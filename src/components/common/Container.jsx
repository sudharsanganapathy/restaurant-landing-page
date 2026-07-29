const Container = ({
  children,
  className = "",
}) => {
  return (
    <div
      className={`
        mx-auto
        w-full
        max-w-[1600px]

        px-6
        md:px-10
        lg:px-14
        xl:px-16

        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Container;