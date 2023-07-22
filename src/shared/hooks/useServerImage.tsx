import { useEffect, useRef } from "react";
import { MyImage } from "../interfaces";
import { useEvent, useSocket, useUser } from "../../providers";
import { TryCatch, isMyUrl, toBase64 } from "../utils";

type UseAddEventImageAction = "add" | "edit" | "remove" | "cover";
type UseAddEventImageDestination = "event" | "venue";

export const useServerImage = (
  action: UseAddEventImageAction,
  dest: UseAddEventImageDestination = "event",
  logs: boolean = false
) => {
  const { event, setEvent } = useEvent();
  const { socket } = useSocket();
  const { user } = useUser();

  const running = useRef(false);
  const response = useRef(false);

  const success = useRef(() => {});
  const fail = useRef((err?: string) => {});

  const log = (msg: string, space: boolean = true) => {
    if (!logs) return;
    console.log(`${msg}`);
    if (space) console.log(``);
  };

  let destination = "event:create:images:" + action;

  useEffect(() => {
    if (!socket) return;

    socket.on(`${destination}:success`, (newEvent) => {
      if (response.current) return;

      running.current = false;
      response.current = true;
      setEvent(newEvent);
      log(`Socket called ${destination}:success`, false);
      success.current();
    });

    socket.on(`${destination}:fail`, (msg) => {
      if (response.current) return;

      running.current = false;
      response.current = true;
      log(`Socket ${destination}:fail`, false);
      fail.current(msg);
    });
  }, [socket, logs]);

  const submit = (
    {
      cover,
      image,
    }: {
      cover?: string;
      image?: MyImage;
    },
    successCb?: () => void,
    failCb?: (err?: string) => void
  ) => {
    log(`Submit Called`, false);
    if (successCb) success.current = successCb;
    if (failCb) fail.current = failCb;

    if (!socket) return fail.current(`socket`);
    if (!event) return fail.current(`event`);
    if (!user) return fail.current(`user`);
    if (running.current) return fail.current(`running`);

    response.current = false;

    if (cover) {
      let data = {
        draftId: event.draftId,
        userId: user.userId,
        coverImage: cover,
      };
      log(
        `Socket Sent: ${destination}
      `
      );
      socket.emit(`${destination}`, data);
      return;
    }

    if (image) {
      return TryCatch(
        async () => {
          // log(`Try Catch`);
          running.current = true;
          if (!isMyUrl(image.url)) {
            log(`Transforming Base Image`, false);
            image.url = await toBase64(image.url, image.name, image.type);
          }

          for await (let crop of image.cropped) {
            if (!crop.url) continue;

            if (isMyUrl(crop.url)) continue;

            log(`Transforming Crop ${crop.cropType} Image`, false);
            crop.url = await toBase64(
              crop.url,
              `${crop.cropType}-${image.name}`,
              image.type
            );
          }

          let data = {
            draftId: event.draftId,
            userId: user.userId,
            image,
          };

          log(
            `${destination}
          `
          );

          socket.emit(`${destination}`, data);
        },
        (err) => {
          running.current = false;
          return fail.current(err);
        }
      );
    }
  };

  return submit;
};
