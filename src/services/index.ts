import { Request, Response } from 'express';
import { scrapeCNN, fetchArticleContent } from './scrapeNews';
import { summarizeText } from './summarizeNews';

export const newsService = {
  async getNewsSummary(req: Request, res: Response) {
    const query = req.query.q as string;
    if (!query) return res.status(400).json({ error: 'Missing query parameter q' });

    try {
      const articleUrls = await scrapeCNN(query);
      if (articleUrls.length === 0) {
        return res.status(404).json({ error: 'No articles found' });
      }

      const articleContent = await fetchArticleContent(articleUrls[0]);
      const summary = await summarizeText(articleContent);

      res.json({ url: articleUrls[0], summary });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Failed to fetch news summary' });
    }
  },
};
