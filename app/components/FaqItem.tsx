export default function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details>
      <summary>{question}<span aria-hidden="true">+</span></summary>
      <p>{answer}</p>
    </details>
  );
}
