import { CATEGORY_VISUALS } from '../src/data/content/shopVisuals';
import { SHOP_CATEGORIES } from '../src/data/content/shop';

const SITE_URL = 'https://dinqethiopiatourandevent.com';
const FIRESTORE_PROJECT_ID = 'dinq-ethiopia-tour';
const FIREBASE_API_KEY = 'AIzaSyDIflxzUxyylkYWXc_0zgieUntuG2CmJbA';

type ApiRequest = {
  method?: string;
  query: Record<string, string | string[] | undefined>;
};

type ApiResponse = {
  setHeader(name: string, value: string): void;
  status(code: number): ApiResponse;
  send(body: string): void;
};

type FirestoreValue = {
  stringValue?: string;
};

type FirestoreDocument = {
  fields?: Record<string, FirestoreValue>;
};

type ProductPreview = {
  slug: string;
  name: string;
  categoryName: string;
  description: string;
  image: string;
};

const htmlEscape = (value: string): string =>
  value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character] || character);

const getFirestoreString = (
  document: FirestoreDocument,
  fieldName: string,
): string => document.fields?.[fieldName]?.stringValue || '';

const findStaticProduct = (productId: string): ProductPreview | undefined => {
  for (const category of SHOP_CATEGORIES) {
    const visual = CATEGORY_VISUALS[category.id];
    const productIndex = category.items.findIndex((itemName, index) => {
      const slug = itemName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      return productId === `${category.id}-${index}` || productId === slug;
    });

    if (productIndex !== -1) {
      const name = category.items[productIndex];
      return {
        slug: productId,
        name,
        categoryName: category.name,
        description: `${category.summary} Inspected and fitted by Dinq expedition quartermasters in Addis Ababa.`,
        image: visual.itemImages[productIndex % visual.itemImages.length] || visual.heroImage,
      };
    }
  }
};

const getProduct = async (productId: string): Promise<ProductPreview | undefined> => {
  const documentUrl = new URL(
    `https://firestore.googleapis.com/v1/projects/${FIRESTORE_PROJECT_ID}/databases/(default)/documents/products/${encodeURIComponent(productId)}`,
  );
  documentUrl.searchParams.set('key', FIREBASE_API_KEY);

  const result = await fetch(documentUrl);
  if (result.status === 404) return findStaticProduct(productId);
  if (!result.ok) {
    throw new Error(`Firestore returned ${result.status} while loading product metadata`);
  }

  const document = await result.json() as FirestoreDocument;
  const status = getFirestoreString(document, 'status');
  if (status === 'Draft' || status === 'Deleted') return undefined;

  const fallback = findStaticProduct(productId);
  const name = getFirestoreString(document, 'name') || fallback?.name || '';
  if (!name) return undefined;
  const categoryValue = getFirestoreString(document, 'categoryName')
    || getFirestoreString(document, 'category');
  const normalizedCategory = categoryValue.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const matchedCategory = SHOP_CATEGORIES.find((category) =>
    category.id === normalizedCategory
    || category.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') === normalizedCategory,
  );

  return {
    slug: getFirestoreString(document, 'slug') || productId,
    name,
    categoryName: matchedCategory?.name
      || categoryValue
      || fallback?.categoryName
      || 'Expedition Gear',
    description: getFirestoreString(document, 'description') || fallback?.description || '',
    image: getFirestoreString(document, 'image')
      || getFirestoreString(document, 'coverImage')
      || fallback?.image
      || '',
  };
};

const renderPreview = (product: ProductPreview): string => {
  const title = `${product.name} | ${product.categoryName} — Dinq Tour, Travel & Events`;
  const description = (product.description || `Discover ${product.name} from Dinq Tour, Travel & Events.`)
    .replace(/\s+/g, ' ')
    .slice(0, 300);
  let image = `${SITE_URL}/logo.png`;
  try {
    const candidate = new URL(product.image || image, SITE_URL);
    if (candidate.protocol === 'http:' || candidate.protocol === 'https:') {
      image = candidate.href;
    }
  } catch {
    // Keep the site logo when a product image URL is invalid.
  }

  const url = `${SITE_URL}/shop/${encodeURIComponent(product.slug)}`;
  const safeTitle = htmlEscape(title);
  const safeDescription = htmlEscape(description);
  const safeImage = htmlEscape(image);
  const safeUrl = htmlEscape(url);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${safeTitle}</title>
    <meta name="description" content="${safeDescription}">
    <meta property="og:type" content="product">
    <meta property="og:site_name" content="Dinq Tour, Travel &amp; Events">
    <meta property="og:title" content="${safeTitle}">
    <meta property="og:description" content="${safeDescription}">
    <meta property="og:image" content="${safeImage}">
    <meta property="og:url" content="${safeUrl}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${safeTitle}">
    <meta name="twitter:description" content="${safeDescription}">
    <meta name="twitter:image" content="${safeImage}">
    <link rel="canonical" href="${safeUrl}">
  </head>
  <body><a href="${safeUrl}">View ${safeTitle}</a></body>
</html>`;
};

export default async function handler(request: ApiRequest, response: ApiResponse): Promise<void> {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD');
    response.status(405).send('Method not allowed');
    return;
  }

  const productId = request.query.productId;
  if (typeof productId !== 'string' || !productId.trim()) {
    response.status(400).send('A product ID is required');
    return;
  }

  try {
    const product = await getProduct(productId);
    if (!product) {
      response.status(404).send('Product not found');
      return;
    }

    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400');
    response.status(200).send(request.method === 'HEAD' ? '' : renderPreview(product));
  } catch (error) {
    console.error('Unable to generate product social preview:', error);
    response.status(502).send('Unable to load product preview');
  }
}
