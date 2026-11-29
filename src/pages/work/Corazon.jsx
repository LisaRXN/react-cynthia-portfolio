import { useTranslation } from "react-i18next";
import { Carousel } from "../../components/shared/Carousel";
import { WorkDetail } from "../../components/work/WorkDetail";

export function Corazon() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen h-auto px-10 lg:px-20 py-5 mb-10 md:max-w-screen-2xl m-auto md:mb-20">
      <WorkDetail
        title="Corazón en la Pansa"
        subtitle="Cusqueña - Publicis"
        video="https://player.vimeo.com/video/630211406?h=2bbac42c5d"
        overview={t('projects.project4.overview')}

      />
      <div className="m-auto md:px-10">
        <Carousel
          images={[
            "corazon01.webp",
            "corazon02.webp",
            "corazon1.webp",
            "corazon2.webp",
            "corazon3.webp",
            "corazon4.webp",
            "corazon5.webp",
            "corazon6.webp",
            "corazon7.webp",
            "corazon8.webp",
            "corazon9.webp",
            "corazon10.webp",
          ]}
        />

        <div className="w-full xl:w-4/5 h-auto m-auto grid place-items-center lg:grid-cols-2 gap-y-5 mt-20 md:max-w-screen-2xl">
          <div className="w-full h-[200px] md:h-[500px] lg:h-[700px] m-auto">
            <img
              src="/img/corazon5.webp"
              className="w-auto h-full object-left object-cover rounded-t-lg lg:rounded-l-lg m-auto"
            />
          </div>
          <div className="flex flex-col gap-5 lg:gap-20 md:p-10 uppercase text-3xl md:text-5xl text-zinc-50 font-tusker font-bold">
            <div className="flex flex-col gap-2 md:gap-4">
              <p>Para</p>
              <p>un</p>
              <p>ceviche</p>
              <p>norteño,</p>
              <p>una</p>
              <p>dorada</p>
              <p>como</p>
              <p>el sol</p>
            </div>
            <img
              src="/img/logo-cusquena.webp"
              className=" h-[50px] w-auto self-end"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
}
