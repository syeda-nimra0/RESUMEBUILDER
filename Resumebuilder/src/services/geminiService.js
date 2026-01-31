const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

export const geminiService = {
  // Enhance resume summary
  async enhanceSummary(currentSummary, jobTitle, experience) {
    try {
      const prompt = `As a professional resume writer, enhance this professional summary for a ${jobTitle} with ${experience} years of experience. Make it ATS-friendly, impactful, and concise (3-4 lines):

Current Summary: ${currentSummary}

Return only the enhanced summary without any additional text or formatting.`;

      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        })
      });

      if (!response.ok) throw new Error('Failed to enhance summary');

      const data = await response.json();
      const enhancedText = data.candidates?.[0]?.content?.parts?.[0]?.text || currentSummary;
      
      return { data: enhancedText.trim(), error: null };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  // Enhance work experience description
  async enhanceExperience(jobTitle, currentDescription, skills) {
    try {
      const prompt = `As a professional resume writer, enhance this work experience description for a ${jobTitle}. Make it ATS-friendly with action verbs and quantifiable achievements. Include relevant keywords: ${skills.join(', ')}

Current Description: ${currentDescription}

Provide 3-5 bullet points that highlight achievements and impact. Return only the bullet points, one per line, starting with "•".`;

      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        })
      });

      if (!response.ok) throw new Error('Failed to enhance experience');

      const data = await response.json();
      const enhancedText = data.candidates?.[0]?.content?.parts?.[0]?.text || currentDescription;
      
      return { data: enhancedText.trim(), error: null };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  // Suggest skills based on job title
  async suggestSkills(jobTitle, currentSkills) {
    try {
      const prompt = `For a ${jobTitle} position, suggest 10 relevant professional skills that would be valuable on a resume. Current skills: ${currentSkills.join(', ')}

Return only the skill names, one per line, without numbers or bullets. Focus on in-demand, ATS-friendly skills.`;

      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        })
      });

      if (!response.ok) throw new Error('Failed to suggest skills');

      const data = await response.json();
      const skillsText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const skills = skillsText.split('\n').filter(s => s.trim()).map(s => s.trim());
      
      return { data: skills, error: null };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  // Optimize resume for ATS
  async optimizeForATS(resumeData, targetJobDescription) {
    try {
      const prompt = `Analyze this resume and provide ATS optimization suggestions based on the target job description:

Resume Summary: ${resumeData.summary}
Skills: ${resumeData.skills?.join(', ')}
Job Description: ${targetJobDescription}

Provide specific recommendations in these categories:
1. Keywords to add
2. Skills to emphasize
3. Summary improvements
4. Overall ATS score (0-100)

Return the response in this exact format:
SCORE: [number]
KEYWORDS: [comma-separated list]
SKILLS: [comma-separated list]
SUMMARY: [improved summary]`;

      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        })
      });

      if (!response.ok) throw new Error('Failed to optimize for ATS');

      const data = await response.json();
      const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      
      // Parse the response
      const scoreMatch = responseText.match(/SCORE:\s*(\d+)/);
      const keywordsMatch = responseText.match(/KEYWORDS:\s*(.+)/);
      const skillsMatch = responseText.match(/SKILLS:\s*(.+)/);
      const summaryMatch = responseText.match(/SUMMARY:\s*(.+)/);
      
      return { 
        data: {
          score: scoreMatch ? parseInt(scoreMatch[1]) : 0,
          keywords: keywordsMatch ? keywordsMatch[1].split(',').map(k => k.trim()) : [],
          skills: skillsMatch ? skillsMatch[1].split(',').map(s => s.trim()) : [],
          summary: summaryMatch ? summaryMatch[1].trim() : ''
        }, 
        error: null 
      };
    } catch (error) {
      return { data: null, error: error.message };
    }
  }
};