function sendMessage() {
  const inputField = document.getElementById("user-input");
  const message = inputField.value.trim();
  if (message === "") return;

  const chatBox = document.getElementById("chat-box");

  // Display user message
  const userMsgDiv = document.createElement("div");
  userMsgDiv.classList.add("user-message");
  userMsgDiv.innerText = message;
  chatBox.appendChild(userMsgDiv);

  inputField.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  // Generate bot reply
  setTimeout(() => {
    const botReply = getBotReply(message);
    const botMsgDiv = document.createElement("div");
    botMsgDiv.classList.add("bot-message");
    botMsgDiv.innerText = botReply;
    chatBox.appendChild(botMsgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 700);
}

// Simple chatbot logic
function getBotReply(message) {
  message = message.toLowerCase();

  if (message.includes("course") || message.includes("program"))
    return "We offer B.E, B.Tech, M.E, and MBA programs. Which course are you interested in?";
  if (message.includes("admission"))
    return "Admissions are open! You can apply online through our official website or visit the admission office.";
  if (message.includes("fees"))
    return "The fee structure varies by course. Please visit our ‘Fees’ section on the college website for details.";
  if (message.includes("contact"))
    return "You can contact us at +91 98765 43210 or email info@college.edu.";
  if (message.includes("location") || message.includes("address"))
    return "Our college is located at Green Valley Road, Chennai, Tamil Nadu.";
  if (message.includes("placement"))
    return "We have 90% placement every year with top recruiters like Infosys, TCS, Wipro, and HCL.";
  if (message.includes("library"))
    return "Our library has over 50,000 books and provides digital access to journals and research papers.";
  if (message.includes("thank"))
    return "You're welcome! 😊";
  
  return "I'm not sure about that. Please contact the college office for detailed information.";
}
