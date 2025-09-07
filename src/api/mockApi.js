// Simulated API that returns structured data
export const fetchMockResponse = (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        headline: ` ${data.company} presents an innovative solution `,
        subhead: ` Solving: ${data.problem} ... `,
        body: ` Our approach is: ${data.solution}\n\n We are asking for: ${data.ask}\n\n Tone: ${data.tone}`,
      });
    }, 500); // simulate latency
  });
};
