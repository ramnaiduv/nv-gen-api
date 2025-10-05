import { Request, Response } from 'express';
import axios from 'axios';
import cheerio from 'cheerio';

export async function scrapeCNN(query: string): Promise<string[]> {
  const searchUrl = `https://edition.cnn.com/search?q=${encodeURIComponent(query)}&size=10`;
  const { data } = await axios.get(searchUrl);
  const $ = cheerio.load(data);

  const links: string[] = [];

  $('.cnn-search__result-headline a').each((_, el) => {
    const href = $(el).attr('href');
    if (href && href.startsWith('/')) {
      links.push(`https://edition.cnn.com${href}`);
    }
  });

  return links;
}

// Simple fetch article content from CNN article page
export async function fetchArticleContent(url: string): Promise<string> {
  const { data } = await axios.get(url);
  const $ = cheerio.load(data);

  // CNN article text is usually inside div.l-container .zn-body__paragraph
  let content = '';
  $('.l-container .zn-body__paragraph').each((_, el) => {
    content += $(el).text() + '\n';
  });

  // fallback if no paragraphs found
  if (!content) {
    content = $('article').text();
  }

  return content.trim();
}
