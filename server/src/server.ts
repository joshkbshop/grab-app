import "dotenv/config";
import express from "express";
import swaggerUI from "swagger-ui-express";
import { withAuth } from "./lib/helpers/withAuth";
import http from "node:http";
import cors from "cors";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";
import { Server } from "socket.io";

//Router Imports
import UserRouter from "@/routes/user.route";
import ServiceRouter from "@/routes/service.route";
import RoleRouter from "@/routes/role.route";
import ProfileRouter from "@/routes/profile.route";
import ProductRouter from "@/routes/product.route";
// import MediaRouter from "@/routes/media.route";
import LogsRouter from "@/routes/logs.route";
import Duration_Price from "@/routes/duration_price.route";
import BranchRoute from "@/routes/branch.route";
import BookingRoute from "@/routes/booking.route";
import AuthRouter from "@/routes/auth.route";
import AddressRouter from "@/routes/address.route";
import CategoryRouter from "@/routes/category.route";
import PermissionRouter from "@/routes/permission.route";
import ApplicationRouter from "@/routes/application.route";
import SurveyRouter from "@/routes/survey.route";
import DeviceSession from "@/routes/deviceSession.route";
import { initSocket } from "./lib/socket";
import client from "prom-client";

export const app = express();

client.collectDefaultMetrics();

const server = http.createServer(app);

initSocket(server);

const gauge = new client.Gauge({
  name: "heap_used_bytes",
  help: "Used heap in bytes",
});

setInterval(() => {
  gauge.set(process.memoryUsage().heapUsed);
}, 5000);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.get("/metrics", async (req, res, next) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
  next;
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(cookieParser());
app.use(limiter);

app.use("/users", UserRouter);
app.use("/maintenance/category/services", ServiceRouter);
app.use("/maintenance/roles", RoleRouter);
app.use("/maintenance/permissions", PermissionRouter);
app.use("/maintenance/deviceSession", DeviceSession);
app.use("/users/profile", ProfileRouter);
app.use("/products", ProductRouter);
app.use("/services/duration_price", Duration_Price);
app.use("/maintenance/branches", BranchRoute);
app.use("/bookings", BookingRoute);
app.use("/users/profile/address", AddressRouter);
app.use("/maintenance/category", CategoryRouter);
app.use("/auth", AuthRouter);
app.use("/applications", ApplicationRouter);
app.use("/surveys", SurveyRouter);
app.use("/user/logs", LogsRouter);

server.listen(process.env.PORT || 4000, () => {
  console.log("The port is running at http://localhost:4000");
  console.log("Swagger docs available at http://localhost:4000/api-docs");
});
