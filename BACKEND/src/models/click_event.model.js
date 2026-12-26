
import mongoose from "mongoose";

const clickEventSchema = new mongoose.Schema({
    shortUrl: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "shortUrl",
        required: true
    },
    clickedAt: {
        type: Date,
        default: Date.now
    }
});

const ClickEvent = mongoose.model("ClickEvent", clickEventSchema);

export default ClickEvent;
