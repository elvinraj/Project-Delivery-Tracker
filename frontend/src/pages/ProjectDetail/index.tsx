import * as React from "react";
import {
  GET_PROJECTS,
  // GET_PROJECT_BY_ID,
} from "../../graphQL/projectQueries.ts";
import { useQuery } from "@apollo/client/react";
import CustomTab from "../../components/CustomTab/index.tsx";

const ProjectDetail = () => {
  const [value, setValue] = React.useState(0);
  const { loading, error, data, refetch } = useQuery<any>(GET_PROJECTS);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error</p>;
  console.log(data, "data");
  return (
    <div>
      <CustomTab />
    </div>
  );
};

export default ProjectDetail;
