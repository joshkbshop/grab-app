import { SurveyData } from "@/lib/interface/result";
import useFormQuery from "../../useQuery";
import { Survey, SurveyWData } from "@/lib/interface/survey";

interface GetSurveyParams {
  orderBy: string;
  sortBy: string;
  limit: number;
  after?: string | null;
  authorization?: string | null;
  search?: string | null;
  date_start_time?: string;
  date_end_time?: string;
  status?: string;
}

export const useGetSurvey = ({
  limit,
  orderBy,
  sortBy,
  after,
  authorization,
  search,
  date_end_time,
  date_start_time,
  status,
}: GetSurveyParams) => {
  return useFormQuery<SurveyData>({
    headers: {
      "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      Authorization: `Bearer ${authorization}`,
    },
    key: [
      "Surveys",
      search,
      sortBy,
      limit,
      orderBy,
      after,
      date_start_time,
      date_end_time,
      status,
    ],
    params: {
      limit,
      orderBy,
      sortBy,
      search,
      status,
      date_end_time,
      date_start_time,
    },
    url: "surveys/getAllSurveys",
  });
};

interface GetSurveyIDParams {
  survey_id: string;
}
export const useGetSurveyId = ({ survey_id }: GetSurveyIDParams) => {
  return useFormQuery<SurveyWData>({
    key: ["SurveyID", survey_id],
    url: `surveys/getSurveyById/${survey_id}`,
  });
};
