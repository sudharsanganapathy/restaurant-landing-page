// Container.jsx
const Container = ({ children }) => {
  return (
    <div className="mx-auto w-[96%] max-w-[1800px]">
      {children}
    </div>
  );
};

export default Container;