
import wrapAsync from "../utils/tryCatchWrapper.js";
import { getAllUserUrlsDao, deleteUserUrlDao } from "../dao/user.dao.js";
import shortUrl from "../models/short_url.model.js";
import ClickEvent from "../models/click_event.model.js";

export const getAllUserUrls = wrapAsync(async (req, res) => {
  const { _id } = req.user;
  const urls = await getAllUserUrlsDao(_id);
  res.status(200).json({ message: "success", urls });
});

export const deleteUserUrl = wrapAsync(async (req, res) => {
  const { id } = req.params;
  const { _id } = req.user;
  const deletedUrl = await deleteUserUrlDao(id, _id);

  if (!deletedUrl) {
    return res.status(404).json({
      message: "URL not found or unauthorized to delete"
    });
  }

  res.status(200).json({
    message: "URL deleted successfully",
    id
  });
});

// Get click analytics for the last 7 days
export const getUserClickAnalytics = wrapAsync(async (req, res) => {
  const userId = req.user._id;

  const userUrls = await shortUrl.find({ user: userId }).select("_id");

  const urlIds = userUrls.map((url) => url._id);

  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());

  const startDate = new Date(`${today}T00:00:00+05:30`);
  startDate.setDate(startDate.getDate() - 6);

  const analytics = await ClickEvent.aggregate([
    {
      $match: {
        shortUrl: { $in: urlIds },
        clickedAt: { $gte: startDate }
      }
    },
    {
      $group: {
        _id: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$clickedAt",
            timezone: "Asia/Kolkata"
          }
        },
        clicks: { $sum: 1 }
      }
    },
    {
      $sort: { _id: 1 }
    }
  ]);

  res.status(200).json({
    message: "Analytics fetched successfully",
    analytics
  });
});
