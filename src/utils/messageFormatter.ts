export const formatMessageText = (text: string): string => {
  if (!text || typeof text !== 'string') return '';
  
  let formattedText = text;
  
  formattedText = formattedText
    .replace(/\r\n/g, '\n') 
    .replace(/\r/g, '\n')   
    .trim();
  
  const urlRegex = /(https?:\/\/[^\s)]+)/g;
  formattedText = formattedText.replace(urlRegex, (url: string) => {
    try {
      const urlObj = new URL(url);
      const displayText = urlObj.hostname.replace('www.', '');
      return `[${displayText}](${url})`;
    } catch {
      return `[${url}](${url})`;
    }
  });
  
  formattedText = formattedText
    .replace(/^#{1,6}\s+(.+)$/gm, (match, content) => {
      const level = match?.match(/^#+/)?.[0]?.length || 0;
      const headerText = content.trim();
      return `${'#'.repeat(level)} ${headerText}`;
    });
  
  formattedText = formattedText
    .replace(/^[\s]*[•▪▫‣⁃]\s+/gm, '• ')  
    .replace(/^[\s]*[-]\s+/gm, '• ')        
    .replace(/^[\s]*[+]\s+/gm, '• ')        
    .replace(/^[\s]*[*]\s+/gm, '• ')        
    .replace(/^[\s]*[o]\s+/gm, '• ');       
  
  formattedText = formattedText
    .replace(/^[\s]*(\d+)[.)]\s+/gm, '$1. ')  
    .replace(/^[\s]*(\d+)[-]\s+/gm, '$1. ');  
  
  formattedText = formattedText
    .replace(/\*\*([^*]+)\*\*/g, '**$1**')  
    .replace(/\*([^*]+)\*/g, '*$1*')        
    .replace(/`([^`]+)`/g, '`$1`')          
    .replace(/_{2}([^_]+)_{2}/g, '**$1**')  
    .replace(/_{1}([^_]+)_{1}/g, '*$1*');   
  
  formattedText = formattedText
    .replace(/(Symptoms?|Signs?):\s*/gi, '**$1:**\n')
    .replace(/(Treatment|Therapy|Management):\s*/gi, '**$1:**\n')
    .replace(/(Causes?|Risk Factors?):\s*/gi, '**$1:**\n')
    .replace(/(Prevention|Preventive):\s*/gi, '**$1:**\n')
    .replace(/(Diagnosis|Diagnostic):\s*/gi, '**$1:**\n')
    .replace(/(Complications?|Side Effects?):\s*/gi, '**$1:**\n')
    .replace(/(When to see a doctor|Seek medical attention):\s*/gi, '**$1:**\n');
  
  formattedText = formattedText
    .replace(/(\d+\s*(mg|g|ml|mcg|units?))\s*([a-z\s]+)/gi, '`$1` $3')
    .replace(/(take|dosage|dose):\s*(\d+)/gi, '$1: **$2**');
  
  formattedText = formattedText
    .replace(/(\d{3}[-.\s]?\d{3}[-.\s]?\d{4})/g, '`$1`')
    .replace(/(emergency|urgent|call 911)/gi, '**$1**');
  
  formattedText = formattedText
    .replace(/\n{3,}/g, '\n\n')           
    .replace(/^\s+|\s+$/g, '')           
    .replace(/\n\s+/g, '\n')              
    .replace(/\s+\n/g, '\n')              
    .replace(/\n\n\n+/g, '\n\n');         
  
  formattedText = formattedText
    .replace(/([.!?])\n(•|\d+\.)/g, '$1\n\n$2')  
    .replace(/(•|\d+\.)\n([A-Z])/g, '$1\n\n$2'); 
  
  return formattedText;
};

export const formatReferences = (papers: Array<{ title: string; url: string }>): string => {
  if (!Array.isArray(papers) || papers.length === 0) {
    return '';
  }
  
  const refsMarkdown = papers
    .map(paper => `• [${paper.title}](${paper.url})`)
    .join('\n');
  
  return `\n\n**References:**\n\n${refsMarkdown}`;
};


export const formatAIResponse = (
  answer: string, 
  papers?: Array<{ title: string; url: string }>
): string => {
  let formattedText = formatMessageText(answer);
  
  if (papers && papers.length > 0) {
    formattedText += formatReferences(papers);
  }
  
  return formattedText;
};

export const formatBackendResponse = (response: any): string => {
  if (!response) {
    return 'I apologize, but I couldn\'t process that response. Please try again.';
  }
  
  let answer = '';
  let papers: Array<{ title: string; url: string }> = [];
  let newsArticles: Array<{ title: string; link: string; source: string; date: string; snippet?: string }> = [];
  
  if (typeof response === 'string') {
    answer = response;
  } else if (response.answer) {
    answer = response.answer;
    papers = response.papers_used || response.papers || response.references || [];
    newsArticles = response.metadata?.news_articles || [];
  } else if (response.message) {
    answer = response.message;
    papers = response.papers_used || response.papers || response.references || [];
    newsArticles = response.metadata?.news_articles || [];
  } else if (response.text) {
    answer = response.text;
    papers = response.papers_used || response.papers || response.references || [];
    newsArticles = response.metadata?.news_articles || [];
  } else if (response.content) {
    answer = response.content;
    papers = response.papers_used || response.papers || response.references || [];
    newsArticles = response.metadata?.news_articles || [];
  } else {
    const textContent = Object.values(response).find(value => 
      typeof value === 'string' && value.length > 10
    );
    if (textContent) {
      answer = textContent as string;
    } else {
      return 'I apologize, but I couldn\'t process that response. Please try again.';
    }
  }
  
  let formattedText = formatAIResponse(answer, papers);
  
  if (newsArticles && newsArticles.length > 0) {
    formattedText += formatNewsArticles(newsArticles);
  }
  
  return formattedText;
};

const formatNewsArticles = (articles: Array<{ title: string; link: string; source: string; date: string; snippet?: string }>): string => {
  if (!articles || articles.length === 0) return '';
  
  const formattedArticles = articles
    .filter(article => article && article.title && article.link)
    .slice(0, 5) 
    .map((article, index) => {
      let cleanTitle = article.title.trim();
      if (cleanTitle.length > 80) {
        cleanTitle = cleanTitle.substring(0, 77) + '...';
      }
      
      let formattedDate = article.date;
      try {
        const date = new Date(article.date);
        if (!isNaN(date.getTime())) {
          formattedDate = date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          });
        }
      } catch {
      }
      
      return `${index + 1}. [${cleanTitle}](${article.link})\n   📰 ${article.source} • ${formattedDate}`;
    })
    .join('\n\n');
  
  if (formattedArticles) {
    return `\n\n---\n\n**📰 Latest News:**\n\n${formattedArticles}`;
  }
  
  return '';
};
