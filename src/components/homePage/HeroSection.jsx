import Button from "@mui/material/Button";
import { Lottie } from "lottie-react";

import programmingLottie from "../../assets/lotties/ProgrammingComputer.json";

const HeroSection = () => {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between">
      <div className="w-full md:w-1/2 space-y-4 md:space-y-5 -mt-14 sm:-mt-20 md:mt-20 text-center sm:text-right">
        <h1 className="text-white font-extrabold text-3xl text-center md:text-right lg:text-5xl">
          دنیای کد
        </h1>
        <h2 className="text-white text-xl font-semibold text-center md:text-right md:text-2xl">
          از برنامه‌نویسی تا فناوری
        </h2>
        <p className="text-gray-300 text-sm leading-10">
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
          از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و
          سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای
          متنوع با هدف بهبود ابزارهای کاربردی می باشد کتابهای زیادی در شصت و سه
          درصد گذشته حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد
        </p>
        <Button className="bg-pink-600! text-[16px]! text-white! rounded-2xl! px-6! py-3! mx-auto text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-5 ml-1"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
            />
          </svg>
          مقالات
        </Button>
      </div>
      <div className="w-full md:w-1/2 mt-14">
        <div className="flex justify-center w-full text-center">
          <Lottie
            src={programmingLottie}
            loop
            autoplay
            width="450px"
            height="450px"
            className="w-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
