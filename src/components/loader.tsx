import { Grid } from "react-loader-spinner";

export function Loader() {
  return (
    <main className="w-screen h-screen flex items-center justify-center bg-black">
      <Grid
        visible={true}
        height="80"
        width="80"
        color="#ffff"
        ariaLabel="grid-loading"
        radius="12.5"
        wrapperStyle={{}}
        wrapperClass="grid-wrapper"
      />
    </main>
  );
}
