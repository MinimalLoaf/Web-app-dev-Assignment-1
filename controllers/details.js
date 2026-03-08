import appStore from "../models/app-store.js";

const details = {
  createView(request, response) {
    const itemId = request.params.id;
    const item = appStore.getItemById(itemId);
    const viewData = {
      title: "Game Details",
      item: item,
    };
    response.render("details", viewData);
  },
};

export default details;