import EnrollmentsDao from "./dao";
export default function EnrollmentRoutes(app) {
  const dao = EnrollmentsDao();

  // "current" means the signed-in user from the session
  const resolveUserId = (req, res) => {
    let { uid } = req.params;
    if (uid === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return null;
      }
      uid = currentUser._id;
    }
    return uid;
  };

  const findEnrollmentsForUser = async (req, res) => {
    const uid = resolveUserId(req, res);
    if (!uid) return;
    res.json(await dao.findEnrollmentsForUser(uid));
  };
  const enrollUserInCourse = async (req, res) => {
    const uid = resolveUserId(req, res);
    if (!uid) return;
    await dao.enrollUserInCourse(uid, req.params.cid);
    res.json(await dao.findEnrollmentsForUser(uid));
  };
  const unenrollUserFromCourse = async (req, res) => {
    const uid = resolveUserId(req, res);
    if (!uid) return;
    await dao.unenrollUserFromCourse(uid, req.params.cid);
    res.json(await dao.findEnrollmentsForUser(uid));
  };
  const findUsersForCourse = async (req, res) => {
    res.json(await dao.findUsersForCourse(req.params.cid));
  };

  app.get("/api/users/:uid/enrollments", findEnrollmentsForUser);
  app.post("/api/users/:uid/courses/:cid", enrollUserInCourse);
  app.delete("/api/users/:uid/courses/:cid", unenrollUserFromCourse);
  app.get("/api/courses/:cid/users", findUsersForCourse);
}
