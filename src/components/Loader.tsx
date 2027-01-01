interface LoaderProps {
  text?: string;
}

export function Loader({ text = 'Loading...' }: LoaderProps) {
  return <output className="loader">{text}</output>;
}
