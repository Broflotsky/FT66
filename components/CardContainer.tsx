interface CardContainerProps {
  children: React.ReactElement[];
}

function CardContainer({ children }: CardContainerProps) {
  return <div className="flex flex-wrap gap-8 w-screen mx-6">{children}</div>;
}

export default CardContainer;
