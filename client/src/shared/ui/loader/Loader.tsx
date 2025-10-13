import type { CSSProperties } from "react";
import { MoonLoader } from "react-spinners";

const override: CSSProperties = {
  display: "block",
  margin: "0 auto",
  borderColor: "red",
};

interface LoaderProps {
  isLoading: boolean;
}

const Loader = ({ isLoading }: LoaderProps) => {
  return <MoonLoader color="#4D2E7B" loading={isLoading} cssOverride={override} size={100} />;
};

export default Loader;
