# Mahadev Garments React frontend

## Run
1. Install Node.js (LTS).
2. Extract this project.
3. Open this folder in VS Code.
4. Run `npm install`.
5. Copy `.env.example` to `.env` (or keep the default API URL).
6. Run `npm run dev`.
7. Open http://localhost:5173.

Backend base URL: http://localhost:9898

## Important backend integration notes
- Public endpoints expected: GET `/api/products`, GET `/api/products/{id}`, GET `/api/products/category/{categoryId}`, GET `/api/products/search?name=...`, GET `/api/categories`.
- Auth endpoints expected: POST `/api/auth/register`, POST `/api/auth/login`.
- Cart/order endpoints are wired to the paths previously discussed in the project: `/api/cart/{userId}`, `/api/orders/checkout/{userId}`, `/api/orders/user/{userId}`.
- Checkout expects an existing saved address ID.
- Product response fields used: `id`, `name`, `description`, `price`, `categoryName`, `imageUrl` or `imageUrls`, optional `variants`.
- Product create form currently sends `{name, description, price, categoryId, imageUrl}`. Match this to your actual ProductRequest DTO if its field names differ.
- Cart is stored in browser localStorage in this starter, so no cart API calls are needed yet. The cart service is included as an API integration helper.
- Online payment is only a selectable UI value here; a payment gateway integration is not included.
- If your backend uses different cart, address, order, or product DTO shapes, update the matching service/page before testing those flows.
