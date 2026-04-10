import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Elementary';
const TEST_UNIT = '7';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. ________ your computer very expensive?'], options: ['Were', 'Was', 'Did'], correct: 1, explanation: 'For a singular subject ("your computer"), we use the past tense form of "be", which is "was".' },
        { id: 'g2', text: ['2. I ________ my girlfriend yesterday. She was in London.'], options: ['didn’t go', 'don’t see', 'didn’t see'], correct: 2, explanation: 'To make a past simple negative sentence, we use "didn’t" followed by the base infinitive verb "see".' },
        { id: 'g3', text: ['3. The children ________ a film on TV last night.'], options: ['watching', 'watched', 'watch'], correct: 1, explanation: 'The time marker "last night" requires the past simple tense, so the regular verb "watch" becomes "watched".' },
        { id: 'g4', text: ['4. He ________ his wife beautiful flowers for her birthday.'], options: ['buy', 'buyed', 'bought'], correct: 2, explanation: '"Buy" is an irregular verb, and its correct past simple form is "bought".' },
        { id: 'g5', text: ['5. She ________ at work when I called her.'], options: ['was', 'were', 'is'], correct: 0, explanation: 'The subject "she" takes the singular past tense form of the verb "be", which is "was".' },
        { id: 'g6', text: ['6. ________ you text Paola?'], options: ['Had', 'Were', 'Did'], correct: 2, explanation: 'Questions in the past simple tense are formed using the auxiliary verb "did".' },
        { id: 'g7', text: ['7. I ________ her but I didn’t remember her name.'], options: ['knowed', 'knowwed', 'knew'], correct: 2, explanation: 'The verb "know" is irregular. The correct past simple form is "knew".' },
        { id: 'g8', text: ['8. We didn’t ________ out last night. We were very tired.'], options: ['go', 'went', 'going'], correct: 0, explanation: 'After the negative auxiliary "didn’t", the main verb must be in its bare infinitive form ("go").' },
        { id: 'g9', text: ['9. He ________ work yesterday. He was ill.'], options: ['didn’t', 'doesn’t', 'wasn’t'], correct: 0, explanation: 'To form a negative action in the past simple ("work" as a verb), we use "didn’t" before the base verb.' },
        { id: 'g10', text: ['10. David Bowie ________ American. He was English.'], options: ['doesn’t', 'weren’t', 'wasn’t'], correct: 2, explanation: 'The past simple negative for the singular subject "David Bowie" and the verb "be" is "wasn’t".' },
        { id: 'g11', text: ['11. The bus didn’t stop in Pisa. It only ________ in Rome.'], options: ['did stop', 'stopped', 'stoped'], correct: 1, explanation: 'For short regular verbs ending in a consonant-vowel-consonant (like "stop"), we double the final consonant before adding "-ed".' },
        { id: 'g12', text: ['12. Marie Curie and Louis Pasteur ________ famous scientists.'], options: ['is', 'was', 'were'], correct: 2, explanation: 'Because the subject is plural (two people), we use the plural past tense form of "be", which is "were".' },
        { id: 'g13', text: ['13. A Where ________ you born?', 'B In Cairo.'], options: ['were', 'was', 'did'], correct: 0, explanation: 'When asking about someone\'s birth using "you", the correct past tense form of "be" is "were".' },
        { id: 'g14', text: ['14. Did they ________ a good time at the party?'], options: ['had', 'have', 'has'], correct: 1, explanation: 'In past simple questions starting with "Did", the main verb must be the base infinitive ("have").' },
        { id: 'g15', text: ['15. Vasily and Andrei ________ chess yesterday afternoon.'], options: ['plaid', 'play', 'played'], correct: 2, explanation: 'The past simple of the regular verb "play" is formed by simply adding "-ed", making it "played".' },
        { id: 'g16', text: ['16. My mother ________ dinner last night.'], options: ['not cooked', 'didn’t cooked', 'didn’t cook'], correct: 2, explanation: 'Negative past simple sentences use "didn’t" followed by the base infinitive verb ("cook").' },
        { id: 'g17', text: ['17. A What did you ________ on Friday night?', 'B I went to the cinema.'], options: ['do', 'go', 'doing'], correct: 0, explanation: 'The auxiliary "did" is followed by the base verb. To ask about general activities, we use the verb "do".' },
        { id: 'g18', text: ['18. A ________ at the airport early?', 'B No, we were late.'], options: ['Did you arrive', 'Arrived you', 'You arrived'], correct: 0, explanation: 'Past simple questions must start with the auxiliary "Did", followed by the subject and the base verb.' },
        { id: 'g19', text: ['19. A Did you study French at university?', 'B No, I ________ Spanish and Italian.'], options: ['studyed', 'studied', 'am study'], correct: 1, explanation: 'For verbs ending in a consonant + "y" (like "study"), we change the "y" to "i" and add "-ed".' },
        { id: 'g20', text: ['20. A Did your mother think the film was good?', 'B She ________ it was great.'], options: ['thinked', 'thought', 'thinking'], correct: 1, explanation: '"Think" is an irregular verb, and its correct past simple form is "thought".' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Tick (✓) the correct job.\nb Tick (✓) A, B, or C to complete the expressions.\nc Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'v1', text: ['1. music'], options: ['musician', 'musical', 'musiccian'], correct: 0, explanation: 'A person who plays or creates music as a profession is called a "musician".' },
        { id: 'v2', text: ['2. art'], options: ['artor', 'artist', 'artiste'], correct: 1, explanation: 'A person who produces paintings or drawings is known as an "artist".' },
        { id: 'v3', text: ['3. paint'], options: ['painter', 'paintor', 'painting'], correct: 0, explanation: 'A person whose job is painting buildings or creating painted art is a "painter".' },
        { id: 'v4', text: ['4. compose'], options: ['composeer', 'composor', 'composer'], correct: 2, explanation: 'A person who writes music is called a "composer".' },
        { id: 'v5', text: ['5. science'], options: ['sciencist', 'sciencer', 'scientist'], correct: 2, explanation: 'A person who studies or has expert knowledge in a science is a "scientist".' },
        { id: 'v6', text: ['6. politics'], options: ['politician', 'political', 'politikian'], correct: 0, explanation: 'A person professionally involved in politics is called a "politician".' },
        { id: 'v7', text: ['7. write'], options: ['writing', 'writer', 'writter'], correct: 1, explanation: 'A person who has written a particular text or writes books is a "writer".' },
        { id: 'v8', text: ['8. ________ dinner'], options: ['do', 'go', 'have'], correct: 2, explanation: 'The standard English collocation for eating an evening meal is to "have dinner".' },
        { id: 'v9', text: ['9. ________ by plane'], options: ['get', 'have', 'go'], correct: 2, explanation: 'When talking about modes of transportation, we use the verb "go" (e.g., "go by plane", "go by train").' },
        { id: 'v10', text: ['10. ________ dressed'], options: ['do', 'get', 'go'], correct: 1, explanation: 'The standard phrase for putting on your clothes is "get dressed".' },
        { id: 'v11', text: ['11. ________ a good time'], options: ['have', 'go', 'get'], correct: 0, explanation: 'The common fixed expression for enjoying yourself is "have a good time".' },
        { id: 'v12', text: ['12. ________ a drink'], options: ['go', 'have', 'do'], correct: 1, explanation: 'When consuming a beverage, the standard collocation is to "have a drink".' },
        { id: 'v13', text: ['13. ________ an email'], options: ['get', 'take', 'do'], correct: 0, explanation: 'When you receive an electronic message, you "get an email".' },
        { id: 'v14', text: ['14. ________ up early'], options: ['have', 'get', 'go'], correct: 1, explanation: 'The phrasal verb meaning to rise from bed is "get up".' },
        { id: 'v15', text: ['15. We were at home ________.'], options: ['afternoon yesterday', 'the last afternoon', 'yesterday afternoon'], correct: 2, explanation: 'The correct time expression is "yesterday afternoon". We do not say "the last afternoon".' },
        { id: 'v16', text: ['16. My sister worked long hours ________.'], options: ['the last month', 'last month', 'month last'], correct: 1, explanation: 'We say "last month" without the article "the".' },
        { id: 'v17', text: ['17. Fern didn’t go out ________.'], options: ['last night', 'night last', 'tomorrow night'], correct: 0, explanation: 'The evening of the previous day is always referred to as "last night".' },
        { id: 'v18', text: ['18. Francis started learning German ________.'], options: ['ago two years', 'two years ago', 'two years before'], correct: 1, explanation: 'The word "ago" is placed after the time period to describe how far back in the past something happened.' },
        { id: 'v19', text: ['19. We went to a restaurant on ________.'], options: ['the night', 'night of Friday', 'Friday night'], correct: 2, explanation: 'To specify an evening of a day of the week, we put the day first, like "Friday night".' },
        { id: 'v20', text: ['20. Mia started a new job ________ yesterday.'], options: ['day before', 'a day before', 'the day before'], correct: 2, explanation: 'The fixed expression for two days ago is "the day before yesterday".' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which is the stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['ask<b>ed</b>', 'paint<b>ed</b>', 'finish<b>ed</b>'], correct: 1, explanation: '"Painted" ends with the /ɪd/ sound. "Asked" and "finished" both end with the unvoiced /t/ sound.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['m<b>a</b>de', 'b<b>a</b>d', 'c<b>a</b>me'], correct: 1, explanation: '"Bad" uses the short /æ/ vowel sound. "Made" and "came" both share the /eɪ/ (ay) diphthong.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['cook<b>ed</b>', 'relax<b>ed</b>', 'start<b>ed</b>'], correct: 2, explanation: '"Started" ends with the /ɪd/ sound. "Cooked" and "relaxed" both end with the unvoiced /t/ sound.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['s<b>ai</b>d', 'w<b>a</b>nt', 'w<b>e</b>nt'], correct: 1, explanation: '"Want" uses the short /ɒ/ (oh) vowel sound. "Said" and "went" both share the short /e/ sound.' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['play<b>ed</b>', 'talk<b>ed</b>', 'studi<b>ed</b>'], correct: 1, explanation: '"Talked" ends with the unvoiced /t/ sound. "Played" and "studied" both end with the voiced /d/ sound.' },
        { id: 'p6', text: ['6. Which is the stressed syllable?'], options: ['<b>SCI</b>|en|tist', 'sci|<b>EN</b>|tist', 'sci|en|<b>TIST</b>'], correct: 0, explanation: 'The word "scientist" is stressed on the first syllable (SCI-en-tist).' },
        { id: 'p7', text: ['7. Which is the stressed syllable?'], options: ['<b>AF</b>|ter|noon', 'af|<b>TER</b>|noon', 'af|ter|<b>NOON</b>'], correct: 2, explanation: 'The word "afternoon" has its primary stress on the third syllable (af-ter-NOON).' },
        { id: 'p8', text: ['8. Which is the stressed syllable?'], options: ['<b>NOV</b>|e|list', 'nov|<b>E</b>|list', 'nov|e|<b>LIST</b>'], correct: 0, explanation: 'The word "novelist" is stressed on the first syllable (NOV-e-list).' },
        { id: 'p9', text: ['9. Which is the stressed syllable?'], options: ['<b>YES</b>|ter|day', 'yes|<b>TER</b>|day', 'yes|ter|<b>DAY</b>'], correct: 0, explanation: 'The word "yesterday" is stressed on the first syllable (YES-ter-day).' },
        { id: 'p10', text: ['10. Which is the stressed syllable?'], options: ['<b>COM</b>|pos|er', 'com|<b>POS</b>|er', 'com|pos|<b>ER</b>'], correct: 1, explanation: 'The word "composer" is stressed on the second syllable (com-POS-er).' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}