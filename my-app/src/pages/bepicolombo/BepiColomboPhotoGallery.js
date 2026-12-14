import MissionGallery from "../../components/missions/MissionGallery";
import { useTranslation } from "react-i18next";

const PHOTOS = [
  {
    file: "mercury",
    src: "/bepicolombo/images/mercury.jpg",
    titleUk: "Кратери Меркурія під час близького прольоту",
    titleEn: "Mercury Impact Craters on Close Encounter",
    credit: "ESA / BepiColombo / MCAM · CC BY-SA 3.0 IGO",
    source: "https://www.esa.int/Science_Exploration/Space_Science/BepiColombo/BepiColombo_s_first_views_of_Mercury",
    year: "2021",
    descUk: "Чорно-білий знімок камери MCAM під час зближення з Меркурієм на дистанцію 200 км: видно виразні кільцеві вали кратерів та стародавні вулканічні рівнини.",
    descEn: "MCAM snapshot during a 200 km close approach revealing complex impact craters, central peaks, and smooth ancient volcanic plains."
  },
  {
    file: "venus",
    src: "/bepicolombo/images/venus.jpg",
    titleUk: "Другий проліт Венери",
    titleEn: "Second Venus flyby",
    credit: "ESA / BepiColombo / MCAM · CC BY-SA 3.0 IGO",
    source: "https://www.esa.int/Science_Exploration/Space_Science/BepiColombo/BepiColombo_s_second_Venus_flyby_in_images",
    year: "2021",
    descUk: "Знімок M-CAM від 10 серпня 2021 року. Поряд із освітленим диском Венери видно частини апарата.",
    descEn: "M-CAM frame from 10 August 2021. Spacecraft structures appear next to the illuminated disk of Venus."
  },
  {
    file: "stack",
    src: "/bepicolombo/images/stack.jpg",
    titleUk: "MPO, MOSIF і Mio — ілюстрація",
    titleEn: "MPO, MOSIF and Mio — illustration",
    credit: "ESA / ATG medialab · CC BY-SA 3.0 IGO",
    source: "https://www.esa.int/ESA_Multimedia/Images/2017/04/BepiColombo_exploded_view",
    year: "2018",
    descUk: "На схемі видно планетний орбітер MPO, циліндричний захисний кожух MOSIF та восьмигранний орбітер Mio.",
    descEn: "The illustration shows the MPO spacecraft, the cylindrical MOSIF sunshield and the octagonal Mio orbiter."
  }
];

export default function BepiColomboPhotoGallery() {
 const { i18n } = useTranslation(); const isUk = i18n.language === "uk";
 return <MissionGallery items={PHOTOS} title={isUk ? "Галерея BepiColombo" : "BepiColombo Image Archive"} description={isUk ? "Знімки та ілюстрації місії. Авторство наведено під кожним зображенням." : "Mission images and illustrations, with credits below each image."} />;
}
