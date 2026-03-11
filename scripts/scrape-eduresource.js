// scripts/scrape-eduresource.js
const fs = require('fs');
const path = require('path');

// Dynamically import cheerio since it's an ESM module in newer versions
async function scrapeEduResource() {
    try {
        const cheerio = await import('cheerio');
        console.log("Starting EduResourceZA Scraper...");
        
        const baseUrl = 'https://eduresourcza.com/';
        const results = [];

        // For demonstration, we'll scrape the Grade 12 DBE page which is linked from the homepage
        // The URL pattern looks like: https://eduresourcza.com/dbe-grade12.html
        const targetUrl = 'https://eduresourcza.com/dbe-grade12.html';
        
        console.log(`Fetching ${targetUrl}...`);
        const response = await fetch(targetUrl);
        
        if (!response.ok) {
            throw new Error(`Failed to fetch ${targetUrl}: ${response.status} ${response.statusText}`);
        }
        
        const html = await response.text();
        const $ = cheerio.load(html);
        
        // This is a generic selector strategy. We're looking for links that contain 'pdf' or 'download'
        // or look like resource items. Since we don't know the exact HTML structure, we'll cast a wide net
        // and extract all links, then filter.
        
        let linkCount = 0;
        
        $('a').each((i, element) => {
            const el = $(element);
            const text = el.text().trim();
            const href = el.attr('href');
            
            if (!href) return;
            if (href.includes('javascript:')) return;
            if (href.startsWith('#')) return;
            
            // Resolve relative URLs
            const fullUrl = new URL(href, baseUrl).href;
            
            // Try to figure out if this is a past paper link based on text or URL
            const isLikelyResource = 
                href.toLowerCase().includes('pdf') || 
                href.toLowerCase().includes('download') ||
                text.toLowerCase().includes('paper') ||
                text.toLowerCase().includes('memo') ||
                text.toLowerCase().includes('20'); // Matches years like 2023, 2022
                
            if (isLikelyResource && text.length > 2) {
                // Determine year if it exists in the text
                const yearMatch = text.match(/(20\d{2})/);
                const year = yearMatch ? parseInt(yearMatch[1]) : null;
                
                results.push({
                    title: text,
                    url: fullUrl,
                    year: year,
                    source: 'EduResourceZA',
                    grade: 'Grade 12',
                    scrapedAt: new Date().toISOString()
                });
                linkCount++;
            }
        });
        
        // Remove duplicates based on URL
        const uniqueResults = Array.from(new Map(results.map(item => [item.url, item])).values());
        
        console.log(`Successfully extracted ${uniqueResults.length} potential resource links.`);
        
        // Write to file
        const outputPath = path.join(process.cwd(), 'scripts', 'scraped_papers.json');
        
        // Ensure scripts directory exists
        const dir = path.dirname(outputPath);
        if (!fs.existsSync(dir)){
            fs.mkdirSync(dir, { recursive: true });
        }
        
        fs.writeFileSync(outputPath, JSON.stringify(uniqueResults, null, 2));
        console.log(`Results saved to ${outputPath}`);
        console.log('NOTE: Ensure you review the JSON file. Some links may be internal navigation rather than actual PDFs depending on the site structure.');
        
    } catch (error) {
        console.error("Scraping failed:", error.message);
    }
}

scrapeEduResource();
