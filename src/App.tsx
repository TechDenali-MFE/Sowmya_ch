import { WidgetOptions } from "./index.widget";


interface AppProps {
  options?: WidgetOptions;
}

const App: React.FC<AppProps> = ({ options }: any) => {
  console.log(options)
  const handleIncrease = () => {
    const event = new CustomEvent("increase-counter", {
      detail: {
        value: 1,
      },
    });

    window.dispatchEvent(event);
  };

  return (
    <>
      This is Sowmya Widget
      <div>
        <button onClick={handleIncrease}>
          Add To Cart
        </button>
      </div>
    </>
  )
};

export default App;