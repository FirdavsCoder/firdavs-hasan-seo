# JSON-LD templates

Copy the block for the template, fill real values, keep it valid JSON. Use
absolute URLs. One `<script type="application/ld+json">` per block (or combine
with `@graph`). Validate at search.google.com/test/rich-results after shipping.

## Organization (sitewide, in root layout)
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Your Brand",
  "url": "https://example.com",
  "logo": "https://example.com/logo.png",
  "sameAs": [
    "https://www.instagram.com/yourbrand/",
    "https://t.me/yourbrand"
  ]
}
```
For a store, use `OnlineStore` (a subtype of Organization) and add
`paymentAccepted` — but ONLY payment methods you truly accept.

## WebSite + Sitelinks Search Box (sitewide)
```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "url": "https://example.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://example.com/search?search={query}"
    },
    "query-input": "required name=query"
  }
}
```

## Product (detail page) — the one Google is pickiest about
```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Brand Model Name",
  "description": "Clear one-paragraph description.",
  "image": ["https://example.com/p/123-1.jpg"],
  "brand": { "@type": "Brand", "name": "Brand" },
  "sku": "CLEAN-SKU-NO-SPACES",
  "offers": {
    "@type": "Offer",
    "url": "https://example.com/product/123",
    "priceCurrency": "UZS",
    "price": "1290000",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "hasMerchantReturnPolicy": {
      "@type": "MerchantReturnPolicy",
      "applicableCountry": "UZ",
      "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
      "merchantReturnDays": 2,
      "returnMethod": "https://schema.org/ReturnByMail",
      "returnFees": "https://schema.org/FreeReturn"
    },
    "shippingDetails": {
      "@type": "OfferShippingDetails",
      "shippingRate": { "@type": "MonetaryAmount", "value": "0", "currency": "UZS" },
      "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "UZ" },
      "deliveryTime": {
        "@type": "ShippingDeliveryTime",
        "handlingTime": { "@type": "QuantitativeValue", "minValue": 1, "maxValue": 3, "unitCode": "DAY" },
        "transitTime": { "@type": "QuantitativeValue", "minValue": 4, "maxValue": 10, "unitCode": "DAY" }
      }
    }
  }
}
```
When variants have different prices, use `AggregateOffer` instead of `Offer`:
```json
"offers": {
  "@type": "AggregateOffer",
  "priceCurrency": "UZS",
  "lowPrice": "990000",
  "highPrice": "1490000",
  "offerCount": 7,
  "availability": "https://schema.org/InStock"
}
```

## BreadcrumbList (nested pages)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://example.com" },
    { "@type": "ListItem", "position": 2, "name": "Shoes", "item": "https://example.com/shoes" },
    { "@type": "ListItem", "position": 3, "name": "Nike", "item": "https://example.com/brands/nike" }
  ]
}
```

## FAQPage (help / FAQ — only for real Q&A visible on the page)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How long does delivery take?",
      "acceptedAnswer": { "@type": "Answer", "text": "4–10 days." }
    }
  ]
}
```
Only claim things that are true. FAQ answers get surfaced by Google AND AI
search — a false claim here propagates widely.

## ItemList (category / listing page)
```json
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "url": "https://example.com/product/1" },
    { "@type": "ListItem", "position": 2, "url": "https://example.com/product/2" }
  ]
}
```
