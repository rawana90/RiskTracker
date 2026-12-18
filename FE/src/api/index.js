import axios from 'axios';

export const fetchNews = async (ticker) => {
  const url = `https://newsapi.org/v2/everything?q=${ticker}&apiKey=${process.env.REACT_APP_NEWS_API_KEY}`;
  const res = await axios.get(url);

    //   const testResponse = await axios.request({
        //     url: 'api/detect-fake-news2/',
        //     method: 'post',
        //     baseURL: `http://localhost:5001`,
        // }).then((res)=>{
        //     console.log(res)
        // }).catch((err)=>{
        //     console.log(err)
        // })

        const firstTen = res.data.articles.slice(0, 10);

        const promises = firstTen.map(data => {
          return axios.request({
            url: 'api/detect-fake-news2/',
            method: 'post',
            baseURL: 'http://localhost:5001',
            data: {title: data.title}
          })
        }
        );

        let newsArr = []
        
        const responses = await Promise.all(promises);
        responses.forEach(res => {
          let formatRes = JSON.parse(res?.data?.label)[0][0];
          newsArr.push(formatRes);
        });

        for (const [index, item] of firstTen.entries()) {
          item['newsAnalysis'] = newsArr[index]
        }
        

    // const res2 = await axios.request({
    //       url: 'api/detect-fake-news2/',
    //       method: 'post',
    //       baseURL: `http://localhost:5001`,
    //       data: res.data.article
    // })

    // console.log(res2.data,'in index.js')

  return {data: firstTen};
};

// Very simple sentiment analyzer (mock)
export const analyzeSentiment = (text) => {
  const positiveWords = ['gain', 'up', 'rise', 'positive', 'strong'];
  const negativeWords = ['fall', 'drop', 'down', 'loss', 'weak'];
  const lowerText = text.toLowerCase();

  let score = 0;
  positiveWords.forEach(word => {
    if (lowerText.includes(word)) score++;
  });
  negativeWords.forEach(word => {
    if (lowerText.includes(word)) score--;
  });

  if (score > 0) return 'Positive';
  if (score < 0) return 'Negative';
  return 'Neutral';
};
