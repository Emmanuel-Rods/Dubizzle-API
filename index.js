const fs = require("fs").promises;
const { accessToken } = require("./auth.js");

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runScraper() {
  try {
    console.log("Fetching access token...");
    const token = await accessToken();
    console.log("Access Token successfully fetched!");
  } catch (error) {
    console.warn(
      "Could not fetch token, but continuing with scraper...",
      error.message,
    );
  }

  const url = "https://wd0ptz13zs-dsn.algolia.net/1/indexes/motors.com/query";

  const headers = {
    "X-Algolia-Application-Id": "WD0PTZ13ZS",
    "X-Algolia-API-Key": "d6b5821e97f13c85e69578f39eaff763",
    "User-Agent": "Algolia for Android (3.27.0); Android (11)",
    "Content-type": "application/json; charset=UTF-8",
    Connection: "Keep-Alive",
  };

  const baseParams =
    "attributesToRetrieve=%5B%22added%22%2C%22agent_logo%22%2C%22auto_agent_id%22%2C%22seller_type%22%2C%22category%22%2C%22category_id%22%2C%22category_v2%22%2C%22created_at%22%2C%22details%22%2C%22has_vin%22%2C%22highlighted_ad%22%2C%22is_premium%22%2C%22id%22%2C%22location_list%22%2C%22name%22%2C%22objectID%22%2C%22price%22%2C%22uri%22%2C%22user_id%22%2C%22can_chat%22%2C%22has_phone_number%22%2C%22uuid%22%2C%22photos_count%22%2C%22photo_thumbnails%22%2C%22is_featured_agent%22%2C%22vas%22%2C%22description%22%2C%22is_trusted_seller%22%2C%22trusted_seller_id%22%2C%22show_trusted_seller_logo%22%2C%22trusted_seller_logo%22%2C%22is_verified_user%22%2C%22is_verified_business%22%2C%22business%22%2C%22has_video%22%2C%22is_super_ad%22%2C%22is_cotw_booked%22%2C%22has_whatsapp_number%22%2C%22photo_mains%22%2C%22jobs_logo%22%2C%22permalink%22%2C%22is_reserved%22%2C%22is_coming_soon%22%2C%22has_sms_number%22%2C%22user%22%2C%22details_v2%22%2C%22inventory_type%22%5D&facets=%5B%22language%22%5D&filters=%28category_v2.slug_paths%3A%22motors%2Fused-cars%22%29&hitsPerPage=1000";

  let page = 0; // Algolia pagination starts at 0
  let keepScraping = true;

  while (keepScraping) {
    console.log(`\nFetching page ${page}...`);

    const payload = {
      params: `${baseParams}&page=${page}`,
    };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: headers,
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.hits || data.hits.length === 0) {
        console.log(`Page ${page} returned 0 hits. Scraping complete!`);
        keepScraping = false;
        break;
      }

      const fileName = `page${page}.json`;
      await fs.writeFile(fileName, JSON.stringify(data, null, 2), "utf-8");
      console.log(`Saved ${data.hits.length} records to ${fileName}`);

      page++;

      await delay(1000);
    } catch (error) {
      console.error(`Error fetching page ${page}:`, error.message);
      break;
    }
  }
}

runScraper();
