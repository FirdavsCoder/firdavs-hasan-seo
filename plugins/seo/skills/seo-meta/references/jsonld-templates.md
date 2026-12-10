# JSON-LD templates

Copy the block for the template, fill real values, keep it valid JSON. Use
absolute URLs for your own pages. `{{SITE}}` stands for your site origin —
replace it. The `schema.org` values are the structured-data vocabulary and must
stay exactly as written (they are identifiers, not links to follow). One
structured-data script per block (or combine with `@graph`). Validate with
Google's Rich Results Test after shipping.

## Organization (sitewide, in root layout)
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Your Brand",
  "url": "{{SITE}}",
  "logo": "{{SITE}}/logo.png",
  "sameAs": [
    "{{YOUR_INSTAGRAM_PROFILE}}",
    "{{YOUR_TELEGRAM_CHANNEL}}"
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
  "url": "{{SITE}}",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "{{SITE}}/search?search={query}"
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
  "image": ["{{SITE}}/p/123-1.jpg"],
  "brand": { "@type": "Brand", "name": "Brand" },
  "sku": "CLEAN-SKU-NO-SPACES",
  "offers": {
    "@type": "Offer",
    "url": "{{SITE}}/product/123",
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
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "{{SITE}}" },
    { "@type": "ListItem", "position": 2, "name": "Shoes", "item": "{{SITE}}/shoes" },
    { "@type": "ListItem", "position": 3, "name": "Nike", "item": "{{SITE}}/brands/nike" }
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
    { "@type": "ListItem", "position": 1, "url": "{{SITE}}/product/1" },
    { "@type": "ListItem", "position": 2, "url": "{{SITE}}/product/2" }
  ]
}
```
