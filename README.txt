SUMA WELLNESS — FINAL STATIC WEBSITE

PROJECT FILES
- index.html: homepage and collection overview
- shop.html: all products, search, category filter and currency selector
- suma-beauty.html, suma-living.html, immune-boosters.html: original collection pages
- premium-selected.html, suma-baby.html, better-life.html
- cardiovascular-health.html, digestive-health.html, bone-joint-care.html
- about-us.html, testimonials.html, contact.html
- styles1.css: shared responsive styling
- app.js: product catalogue, product details, currency display, cart and WhatsApp order handoff
- images/: add product photographs here; product-placeholder.svg is a temporary placeholder

HOW TO RUN
1. Extract the ZIP file.
2. Open the extracted folder in Visual Studio Code.
3. Open index.html with the Live Server extension, or open index.html directly in a browser.
4. Visit Shop to search products, filter collections and change between UGX and USD.

CATALOGUE
45 products across 9 categories:
- Suma Beauty: 4 products (Complete Glow Set and Advanced Beauty Set have been removed)
- Suma Living: 4
- Immune Boosters: 8
- Premium Selected: 4
- Suma Baby: 3
- Better Life: 6
- Cardiovascular Health: 5
- Digestive Health: 7
- Bone & Joint Care: 4

PRODUCT INFORMATION
Product descriptions, ingredients, benefits, package sizes, directions and cautions are based on the product information supplied by the website owner. Some details were not included in the source notes and are marked as not specified; verify these against the actual product packaging before publishing. Some source notes contain inconsistent product names, dosage forms or unclear instructions; these have been flagged in the product details for verification. Product claims are supplier-provided and are not independently verified or medical advice.

EDITING PRICES
All prices are editable in app.js in the PRODUCTS array. Prices are stored in KES as the master values and converted for display.
The exchange rates are fixed reference values in app.js and should be updated periodically. They are not a live exchange-rate feed.

CURRENCY
Customers can select UGX or USD on the Shop page. Their choice is saved in browser localStorage and is used for product prices, cart totals and WhatsApp order messages.

IMAGES
The uploaded project did not include the actual product photo files. Add the correct product photographs in the images folder and update each product's image path in app.js. A branded placeholder is used for new catalogue items until real photographs are added. The homepage hero image can be added as images/landing-hero.jpg.

FUNCTIONALITY
- Responsive layout and navigation
- Nine product collections
- Product search and category filtering
- Product detail popup with description, ingredients, benefits, directions, pack size and cautions
- Shared browser-local cart, quantity controls and subtotal
- USD / UGX display selector
- WhatsApp order handoff and contact enquiry form
- Newsletter front-end confirmation only

NOT CONNECTED
- No database or admin dashboard
- No secure online payment gateway
- M-Pesa, MTN MoMo, Visa and Mastercard are listed as payment options only; online processing is not connected
- Newsletter form is not connected to an email marketing service
- Shipping, returns, privacy and terms pages remain enquiry links

BEFORE LAUNCH
- Verify every product label, ingredient, benefit, dosage, price and package size.
- Verify the flagged product-name/dosage inconsistencies in the supplied notes.
- Add genuine product photographs and the homepage hero image.
- Confirm WhatsApp number, business email, currency exchange rates and payment provider details.
- Obtain appropriate review of health-product claims and legal policies.
