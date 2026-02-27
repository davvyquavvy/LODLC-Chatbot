const courses = [
    { name: "B.Sc. Accounting", keywords: ["accounting"], requirement: "Applicants must possess at least five (5) ‘O’ level passes at credit level including English Language, Mathematics, Economics, and any two (2) subjects in Sciences, Social Sciences, or the Arts, and meet the UME cut off point." },
    { name: "B.Sc. Marketing", keywords: ["marketing"], requirement: "Applicants must possess at least five (5) ‘O’ level passes at credit level including Mathematics, English Language, Economics, and any two (2) from Marketing, Business Administration, Geography, Commerce, Government, or Financial Accounting." },
    { name: "B.Sc. Computer Science", keywords: ["computer science","computing"], requirement: "Applicants must possess at least five (5) ‘O’ level passes at credit level including English Language, Mathematics, Physics, and any two subjects from Chemistry, Biology, Agricultural Science, Economics, or Geography." },
    { name: "B.Sc. Agricultural Economics", keywords: ["agricultural economics"], requirement: "Applicants must possess at least five (5) ‘O’ level passes at credit level (WAEC/NECO/NABTEB/GCE) in English, Mathematics, Chemistry, Physics, Agricultural Science or Biology. Economics or Geography may be accepted in lieu of Physics provided the candidate scores at least a Pass in Physics." },
    { name: "B.Sc. Agricultural Extension and Rural Development", keywords: ["agricultural extension","rural development"], requirement: "Applicants must possess at least five (5) ‘O’ level passes at credit level including English Language, Mathematics, Physics, Chemistry, and Biology or Agricultural Science." },
    { name: "B.Sc. Agriculture (Crop and Environmental Protection)", keywords: ["crop and environmental protection"], requirement: "Applicants must possess at least five (5) ‘O’ level passes at credit level including English, Mathematics, Chemistry, Physics, and Agricultural Science or Biology." },
    { name: "B.Sc. Agriculture (Crop Production and Soil Science)", keywords: ["crop production","soil science"], requirement: "Applicants must possess at least five (5) ‘O’ level passes at credit level including English, Mathematics, Chemistry, Physics, and Agricultural Science or Biology." },
    { name: "B.Sc. Cyber Security", keywords: ["cyber security","cybersecurity"], requirement: "Applicants must possess at least five (5) ‘O’ level passes at credit level including English, Mathematics, Physics, and any two from Chemistry, Biology, Agricultural Science, Economics, or Geography." },
    { name: "B.Sc. Science Laboratory Technology", keywords: ["science laboratory technology","slabtech"], requirement: "Applicants must possess at least five (5) ‘O’ level passes at credit level including English, Mathematics, Physics, Biology, and Chemistry." },
    { name: "B.Sc. Transport Management", keywords: ["transport management"], requirement: "Applicants must possess at least five (5) ‘O’ level passes at credit level including English, Mathematics, and any three other subjects from Physics, Chemistry, Biology, Economics, Geography, Government, Commerce, or Agricultural Science." },
    { name: "BN.Sc. Nursing Science", keywords: ["nursing science","nursing"], requirement: "Applicants must possess at least five (5) ‘O’ level credits in English, Mathematics, Physics, Chemistry, and Biology, and must be a Registered Nurse (RN)." }
];

const generalRules = [
    { pattern: /admission|admissions|entry/i, response: "The ODL Bachelor’s Degree Programmes are inviting applications for the 2025/2026 academic session. Candidates who scored 180 and above in the 2025/2026 UTME are eligible." },
    { pattern: /available courses|courses offered|courses?/i, response: "The available courses are:\n" + courses.map(c => "- " + c.name).join("\n") },
    { pattern: /general requirements|jamb|orientation/i, response: "General requirements include meeting JAMB minimum requirements, passing literacy and communication competence tests during orientation, and fulfilling entry requirements as prescribed by the university." },
    { pattern: /help|enquiries?|questions|support/i, response: "For inquiries, you can email lodlc@lautech.edu.ng or call +234 816 774 4969." },
];

// ================================
// Function to get response
// ================================
function getResponse(userInput) {
    const input = userInput.trim().toLowerCase();

    // Check general rules first
    for (let rule of generalRules) {
        if (rule.pattern.test(input)) return rule.response;
    }

    // Check courses
    const matchedCourses = [];
    courses.forEach(course => {
        course.keywords.forEach(keyword => {
            if (input.includes(keyword.toLowerCase())) {
                matchedCourses.push(`${course.name} Requirements:\n${course.requirement}`);
            }
        });
    });

    if (matchedCourses.length > 0) return matchedCourses.join("\n\n");

    // Default fallback
    return "I’m sorry, I didn’t understand that. Please ask about available courses, admission requirements, or application process.";
}

// ================================
// Function to send message
// ================================
function sendMessage() {
    const userInput = document.getElementById('userInput').value;
    const messagesDiv = document.getElementById('messages');
    if (!userInput) return;

    messagesDiv.innerHTML += `<p><strong>You:</strong> ${userInput}</p>`;
    const botResponse = getResponse(userInput);
    messagesDiv.innerHTML += `<p><strong>Bot:</strong> ${botResponse}</p>`;

    document.getElementById('userInput').value = '';
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// ================================
// Event listeners
// ================================
document.getElementById('sendButton').addEventListener('click', sendMessage);
document.getElementById('userInput').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    sendMessage();
}
});
