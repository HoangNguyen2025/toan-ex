const quizDiv = document.getElementById("quiz");

questions.forEach((q, i) => {
  let html = `<p><b>Câu ${i+1}:</b> ${q.question}</p>`;
  q.options.forEach((opt, j) => {
    html += `
      <label>
        <input type="radio" name="q${i}" value="${j}">
        ${opt}
      </label><br>
    `;
  });
  quizDiv.innerHTML += html + "<hr>";
});

function submitQuiz() {
  let score = 0;

  questions.forEach((q, i) => {
    const answer = document.querySelector(`input[name="q${i}"]:checked`);
    if (answer && Number(answer.value) === q.correct) {
      score++;
    }
  });

  document.getElementById("result").innerText =
    `✅ Bạn đúng ${score}/${questions.length} câu`;
}
