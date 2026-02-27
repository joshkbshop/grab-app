import { Prisma, Survey } from "@/lib/generated/prisma/client";
import { surveyArg } from "@/lib/interface/survey";
import ResultFn from "@/lib/pagination/cursorPagination";
import { prisma } from "@/lib/prisma";
import { socket } from "@/lib/socket";

export async function GetAllSurveys({
  date_end_time,
  date_start_time,
  filter: { orderBy, sortBy, search },
  first,
  after,
  status,
}: surveyArg) {
  const where: Prisma.SurveyWhereInput = {
    is_deleted: false,
    ...(search && {
      survey_no: { contains: search, mode: "insensitive" },
    }),
    ...(status && {
      status: {
        equals: status,
      },
    }),
    ...(date_start_time &&
      date_end_time && {
        created_at: {
          gte: new Date(date_start_time),
          lte: new Date(date_end_time),
        },
      }),
  };

  const result = await prisma.survey.findMany({
    where,
    ...(after && {
      skip: 1,
      cursor: { survey_id: after },
    }),
    take: first + 1,
    orderBy: {
      [orderBy]: sortBy,
    },
    include: {
      customer: {
        select: {
          user_id: true,
          Profile: {
            select: {
              first_name: true,
              last_name: true,
            },
          },
        },
      },
      branch: { select: { name: true } },
      booking: { select: { booking_id: true } },
      therapist: {
        select: {
          user_id: true,
          Profile: {
            select: {
              first_name: true,
              last_name: true,
            },
          },
        },
      },
    },
  });

  const hasNextPage = result.length > first;
  const slicedResult = result.slice(0, first);

  return ResultFn<Survey, string>({
    edges: slicedResult.map((result) => ({
      node: result,
      cursor: result.survey_id,
    })),
    pageInfo: {
      hasNextPage,
      endCursor: slicedResult.length
        ? slicedResult[slicedResult.length - 1].survey_id
        : "",
    },
    totalCount: await prisma.survey.count({ where }),
  });
}

export async function GetSurveyById(id: string) {
  return await prisma.survey.findFirst({
    where: { is_deleted: false, survey_no: id },
  });
}

export async function CreateSurvey(id: string, data: any): Promise<any> {
  const survey = await prisma.survey.update({
    data: {
      comments: data.comments,
      heard_about_us: data.heard_about_us,
      staff_feedback: data.staff_feedback,
      therapist_feedback: data.therapist_feedback,
      cleanliness_rating: data.cleanliness_rating,
      overall_satisfaction: data.overall_satisfaction,
      recommend_likelihood: data.recommend_likelihood,

      status: "COMPLETED",
    },
    where: {
      survey_no: id,
    },
  });

  socket().emit("survey:update", survey);

  return survey;
}
