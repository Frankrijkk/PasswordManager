

export default function AboutMe() {
  return (
    <div>
      <h1>About Me</h1>
      <p>Who am I?</p>

        I am a full-stack developer who believes that privacy is a fundamental right, not a premium feature. I studied IT at PJATK in warsaw. My current mission is the development of a next-generation password manager, a project that serves as the ultimate playground for my preferred stack: TypeScript and React on the frontend, with a high-performance Python FastAPI backend backed by PostgreSQL. I don’t just write code; I architect systems where security is baked into the DNA rather than bolted on as an afterthought. My approach combines the rigorous type-safety of a modern development workflow with a relentless focus on the end-user experience, ensuring that "secure" never has to mean "slow."
        <h2>Q&A with The developer</h2>
        <p>Q: First of all, What does your nickname mean?</p>
        Yea I know it sounds funny but it really encompasses who I am. I am a developer that loves geckos, and base64 encoding. It also uses my favourite number. I use it for everything - email, game names, test names and everything else. I started a long time ago and it just stayed this way.
        <p>Q: Why TypeScript over standard JavaScript for this project?</p>
A: When you’re handling encryption keys and sensitive user metadata, "undefined is not a function" isn't just a bug—it’s a liability. TypeScript’s static typing gives me the compile-time confidence I need.
        <p>Q: React is often seen as "heavy"—why use it here?</p>
        A: The component-based architecture is perfect for managing the complex, nested state of a password vault. Plus, the ecosystem of hooks allows me to manage sensitive session data with surgical precision.
        <p>Q: Why FastAPI for the backend?</p>
        A: Its speed is incredible, but the real winner is automatic Pydantic validation. I need to ensure every byte hitting my API is structured exactly how I expect it to be.
        <p>Q: Whats the biggest bug you've encountered?</p>
        A: At some point there was a way to download source code of the backend with the right naming of things. It was really hell to fix and I still dont really know how it worked.
        <p>Q: Why PostgreSQL instead of a NoSQL database?</p>
        A: Relational integrity. Mapping users to vaults, folders, and shared entries requires complex relationships that Postgres handles with rock-solid reliability.
        <p>Q: What's your strategy for API security?</p>
A: JWTs, but with a twist: extremely short-lived tokens and a secure refresh rotation logic to minimize the window for session hijacking.
        <p>Q: Python is "slow" compared to Go or Rust—any concerns?</p>
        A: Not with FastAPI. The asynchronous nature handles concurrent vault syncs beautifully, and the development velocity of Python lets me ship security patches in minutes, not hours.
        <p>Q: For any beginners out there how did you manage the project structure for such a big project?</p>
        A: I followed a "monorepo" approach, with a shared frontend and backend repository. This allows for easy sharing of code and seamless deployment. On the frontend the structure is basically automatically created with vite. On the backend, I have a central src/server.py file that unites all the Router paths that are kept in different folders according to categories like api or database interactions. I also have a folder created for all the uploaded files.

        <h2>To contact me or report any bugs please write an email here: 67base64andgekonlover@gmail.com</h2>
    </div>
  );
}