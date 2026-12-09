# The Engage Craft

Static site. Production serves clean URLs such as /roster from roster.html alongside the roster/ image directory. Run `python3 tools/preview.py` and open http://127.0.0.1:8765 for the same routing locally.

## Updating creators

Edit the food and family data and campaign examples in tools/build-roster.mjs. The tech roster data lives in the JavaScript array in creators.html. Run `node tools/build-roster.mjs` to rebuild static cards, service and creator pages, roster data, structured data and sitemap. Commit the generated HTML with the source changes. Review the homepage cards and metric dates whenever updating figures.

Run `python3 tools/check-seo.py` before deploying. After deployment, check the sitemap URLs on the live domain, submit sitemap.xml in Google Search Console and inspect the homepage, roster and service pages. Monitor brand and non-brand clicks separately, and compare WhatsApp enquiries by landing page using the prefilled messages.

The noindex directive on internal pages does not provide access control. Keep confidential data behind authentication.
