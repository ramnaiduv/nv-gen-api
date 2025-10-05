import axios from "axios";
import { News } from "../models/News";

export async function fetchAndStoreNews() {
  const fromDate = new Date();
  fromDate.setDate(fromDate.getDate() - 7);
  const from = fromDate.toISOString().split("T")[0];

  const response = await axios.get(
    `https://newsapi.org/v2/everything?q=technology&from=${from}&sortBy=publishedAt&apiKey=${process.env.NEWSAPI_KEY}`
  );

  const articles = response.data.articles;

  for (const article of articles) {
    const { title, description, url, publishedAt, content } = article;


    /*
    // Check if already exists
    const exists = await News.findOne({ where: { url } });
    if (exists) continue;

    await News.create({
      title,
      description,
      url,
      publishedAt: new Date(publishedAt),
      content,
      summary: null,
    });*/
  }

  console.log(`Fetched and stored ${articles.length} articles.`);
}
