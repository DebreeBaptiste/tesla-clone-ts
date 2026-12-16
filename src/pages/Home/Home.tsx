/* tools */
import { useContext, useEffect, useState } from "react";
import { ColorContext } from "../../Hooks/ColorContext";

/* components */
import { BackgroundSection } from "../../components/HomeSection/BackgroundSection";
import { Section } from "../../components/HomeSection";
import { SectionButton } from "../../components/HomeSection/SectionButton";
import { SectionModel } from "../../components/HomeSection/SectionModel";

/* types */
import { HomeProps } from "../../@types/data.js";

export const Home = ({ data }: HomeProps) => {
  const [activeSection, setActiveSection] = useState<string>("discover-tesla");
  const [opacity, setOpacity] = useState<number>(1);
  const [timeline, setTimeline] = useState<boolean>(false);

  const { changeColor } = useContext(ColorContext);

  useEffect(() => {
    if (activeSection === "discover-tesla") {
      changeColor("white");
    } else {
      changeColor("black");
    }
  }, [activeSection, changeColor]);

  useEffect(() => {
    setTimeout(() => {
      setTimeline(true);
    }, 1500);
  }, []);

  const sectionData =
    data.items.find((item) => item.className === activeSection) ??
    data.items[0];

  return (
    <main className="home">
      <Section>
        {data.items.map((item) => {
          return (
            <BackgroundSection
              data={item}
              key={item.id}
              setActiveSection={setActiveSection}
              setOpacity={setOpacity}
            />
          );
        })}
        <SectionModel
          name={sectionData.title}
          bookTestDrive={sectionData.bookTestDrive}
          bookTestDriveSlug={sectionData.bookTestDriveSlug}
          opacity={opacity}
          timeline={timeline}
        />
        <SectionButton
          name={sectionData.name}
          buttonDarkText={sectionData.buttonDarkText}
          buttonLightText={sectionData.buttonLightText}
          buttonTransparent={sectionData.buttonTransparent}
          opacity={opacity}
          timeline={timeline}
        />
      </Section>
    </main>
  );
};
