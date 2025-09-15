let Cards1 = () => {
  let card = [
    {
      image: "https://assets.oneweb.mercedes-benz.com/plugin/workbench/assets/4.11.0/icons/shopping.svg",
      title: "Mercedes-Benz Store ",
      desc: "Discover your new Mercedes.",
    },
    {
      image:
        "https://assets.oneweb.mercedes-benz.com/plugin/workbench/assets/4.11.0/icons/dealer.svg",
      title: "Dealer locator",
      desc: "Find a Mecedes-Benz dealer.",
    },
    {
      image: "https://assets.oneweb.mercedes-benz.com/plugin/workbench/assets/4.11.0/icons/calculator.svg",
      title: "Configurator",
      desc: "Configurator your vehicle now.",
    },
    {
      image:
        "https://assets.oneweb.mercedes-benz.com/plugin/workbench/assets/4.11.0/icons/calculator.svg",
      title: "Finance & Insurance",
      desc: "Find the right finacial product for you.",
    },
  ];
  return (
    <>
      <div className="grid grid-rows-2 grid-cols-4 gap-2 mt-20">
        {card.map((elem, index) => {
          let { image, title, desc } = elem;
          return (
            <div
              key={index}
              className="relative bg-[#E4E4E4] flex flex-col items-center w-[18rem] h-[18rem] ml-4 
                         hover:bg-[#a3a3a3] group overflow-hidden"
            >
              <div>
                <img
                  src={image}
                  alt=""
                  className="h-8 w-8 mt-16"
                />
              </div>
              <div className="flex flex-col items-center justify-center mt-8 text-black">
                <h1 className="text-[1.3rem] font-medium">{title}</h1>
                <p>{desc}</p>
              </div>

         
              <span className="absolute bottom-0 left-0 w-0 h-[4px] bg-blue-500 transition-all duration-500 ease-out group-hover:w-full"></span>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Cards1;
