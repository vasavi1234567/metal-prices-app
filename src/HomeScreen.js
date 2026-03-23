import React, { useEffect, useState } from "react";
import { ScrollView } from "react-native";
import MetalCard from "./MetalCard";
import { getMetalPrice } from "./api";

export default function HomeScreen({ navigation }) {
  const metals = ["Silver", "Gold", "Platinum", "Palladium"];

  const [data, setData] = useState({});
  const [loading, setLoading] = useState({});
  const [error, setError] = useState({});

  useEffect(() => {
    metals.forEach((metal) => {
      fetchData(metal);
    });
  }, []);

  const fetchData = async (metal) => {
    setLoading((prev) => ({ ...prev, [metal]: true }));

    try {
      const result = await getMetalPrice(metal);
      setData((prev) => ({ ...prev, [metal]: result }));
    } catch (e) {
      setError((prev) => ({ ...prev, [metal]: true }));
    } finally {
      setLoading((prev) => ({ ...prev, [metal]: false }));
    }
  };

  return (
    <ScrollView>
      {metals.map((metal, index) => (
        <MetalCard
          key={index}
          name={metal}
          data={data[metal]}
          loading={loading[metal]}
          error={error[metal]}
          onPress={() =>
            navigation.navigate("Details", {
              name: metal,
              data: data[metal],
            })
          }
        />
      ))}
    </ScrollView>
  );
}
