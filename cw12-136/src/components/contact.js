import { El } from "../../src/utils/el";
import { url } from "../constant/constant";

export function contact() {
  return El({
    element: "div",
    className: "w-full h-screen grid place-items-center bg-[#E7ECF8]",
    children: [
      El({
        element: "div",
        className:
          "w-[80%] h-fit  bg-amber-50 flex flex-col rounded-2xl shadow-xl p-6 gap-4",
        children: [
          El({
            element: "div",
            className: "flex flex-row-reverse justify-center",
            children: [
              El({
                element: "h1",
                innerText: "دفترچه تلفن",
                className: "text-2xl",
              }),
              El({
                element: "span",
                innerText: "📞",
                className: "text-2xl",
              }),
            ],
          }),
          El({
            element: "input",
            placeholder: "نام و نام خانوادگی",
            className:
              "border border-gray-600 outline-none p-2 rounded-md bg-[#E7ECF8]",
            type: "text",
          }),
          El({
            element: "input",
            placeholder: "شماره تماس",
            className:
              "border border-gray-600 outline-none p-2 rounded-md bg-[#E7ECF8]",
            type: "text",
          }),
          El({
            element: "button",
            innerText: "افزودن مخاطب",
            className: "bg-[#3B7DF3] rounded-md p-2 text-amber-50",
          }),
          El({
            element: "div",
            className: "w-full h-[250px] flex flex-col",
            children: [
              El({
                element: "div",
                className: "bg-[#E7ECF8] flex justify-between p-2 ",
                children: [
                  El({
                    element: "p",
                    innerText: "نام",
                  }),
                  El({
                    element: "p",
                    innerText: "شماره",
                  }),
                  El({
                    element: "p",
                    className: "ml-30",
                    innerText: "عملیات",
                  }),
                ],
              }),
              El({
                element: "div",
                id: "data-user",
                innerText: "is loading",
                className: "flex flex-col mt-3 overflow-auto gap-3",
                children: [],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

const arr = [];
async function getUser() {
  const user = await fetch(url);
  const userData = await user.json();
  arr.push(...userData);
  const data = document.getElementById("data-user");

  data.innerText = "";
  arr.forEach((item) => {
    data.append(
      El({
        element: "div",
        className: "flex justify-between",
        children: [
          El({
            element: "div",
            className: "flex gap-20 ",
            children: [
              El({
                element: "p",
                innerText: item.name,
              }),
              El({
                element: "p",
                innerText: item.number,
              }),
            ],
          }),
          El({
            element: "div",
            className: "flex justify-around gap-10 ",
            children: [
              El({
                element: "button",
                className: "bg-[#E7ECF8] p-1 rounded-md",
                innerText: "✏️ویرایش",
              }),
              El({
                element: "button",
                className: "bg-[#E7ECF8] p-1 rounded-md",
                innerText: "🗑️حذف",
              }),
            ],
          }),
        ],
      })
    );
  });
}

getUser();
