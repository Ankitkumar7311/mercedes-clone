import { BsFillCartFill } from "react-icons/bs";

let Cards = () => {
  let card = [
    {
      image:
        "https://www.mercedes-benz.co.in/content/dam/hq/passengercars/cars/amg-gt/amg-gt-2-doors-coupe-c192/overview/highlights/02-2025/images/mercedes-amg-gt-c192-highlights-gt-63-pro-3302x1858-02-2025.jpg/1752732873363.jpg?im=Crop,rect=(0,0,3302,1857);Resize=(1500,844)",
      title: "Mercedes-AMG GT 63",
      desc: "SO THRILLING. SO AMG.",
      b: "Learn more",
    },
    {
      image:
        "https://www.mercedes-benz.co.in/content/dam/retail/india/Teams-image.png/1752732873363.jpg?im=Crop,rect=(722,0,1857,1858);Resize=(800,800)",
      title: "The new GLE LWB",
      desc: "Know your way",
      b: "Find available cars",
      p:"Learn more"
    },
    {
      image:
        "https://www.mercedes-benz.co.in/content/dam/india/passengercars/new-homepage/GLA.jpg/1752732873363.jpg?im=Crop,rect=(0,597,1536,1536);Resize=(800,800)",
      title: "The new GLA",
      desc: "Dynamic all the way.",
      b: "Find available cars",
      p:"Learn more"
    },
    {
      image:
        "https://www.mercedes-benz.co.in/content/dam/retail/india/gls_image.jpg/1752732873363.jpg?im=Crop,rect=(391,206,1349,1349);Resize=(800,800)",
      title: "The all new GLS 450d 4MATIC AMG Line",
      desc: "Committed to greatness.",
      b: "Learn more",
    },
    {
      image:
        "https://www.mercedes-benz.co.in/content/dam/hq/passengercars/campaigns/compact-car-range/benefits/12-2023/images/mercedes-benz-compact-car-range-benefits-mbux-1884x1884-12-2023.jpg/1752732873363.jpg?im=Crop,rect=(0,0,1884,1884);Resize=(800,800)",
      title: "Browse & Buy your Mercedes-Benz",
      desc: "Explore our Online Store.",
      b: "Find available cars",
    },
  ];
  return (
    <section className="mt-10">
        <h1 className="text-[35px] ml-24 ">Our Recommendations.</h1>
      <div className="flex flex-col  items-center mt-4">
        <div className=" grid grid-rows-2 grid-cols-3 gap-8 ">
          {card.map((elem) => {
            let { image, title, desc, b ,p} = elem;
            return (
              <div className="bg-[rgb(34,40,49)] flex flex-col items-center text-white w-[23rem] h-[28rem]">
                <div className="bg-[#f1f2f3] w-full flex items-center justify-center h-1/2 relative overflow-hidden">
                  <img
                    src={image}
                    alt=""
                    className="h-full w-full object-cover transform transition-transform duration-300 ease-in-out hover:scale-105 p-[20px]"
                  />
                </div>
                <div className="mt-6  mr-36 px-2">
                  <h1 className="text-[1.3rem] font-medium">{title}</h1>
                  <p>{desc}</p>
                </div>
                <div className="flex w-full gap-[15rem] items-center pl-[20px]  mt-4">
                  <button className=" bg-[#1A8BE3] p-[0.8rem] px-8 py-3 hover:bg-[#006ABC]">{b}</button>
                </div>

                <div className="-mt-9 ml-60">
                    <p>{p}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default Cards;
