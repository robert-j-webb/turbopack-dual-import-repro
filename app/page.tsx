import { runCode } from "foo";
import bar from "bar";

export default function Page() {
  bar.runCode("from page.tsx");
  runCode("from page.tsx");
  return <h1>Hello, Next.js!</h1>;
}
