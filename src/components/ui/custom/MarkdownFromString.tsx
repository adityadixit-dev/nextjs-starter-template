import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";

const MarkdownFromString = ({ children }: { children: string }) => {
  return <ReactMarkdown rehypePlugins={[rehypeRaw]}>{children}</ReactMarkdown>;
};

export default MarkdownFromString;
