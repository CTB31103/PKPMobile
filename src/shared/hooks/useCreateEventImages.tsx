import { useEffect, useState } from "react";
import { MyImage } from "../interfaces";
import { useEvent } from "../../providers";
import { stringify } from "../utils";
import { useOnChange } from "./useOnChange";
import { useInit } from "./useInit";
import { useTimeout } from "./useTimeout";
import { useServerImage } from "./useServerImage";

type UseCreateEventImagesProps = {
  cropImage?: MyImage | null;
  cropChange: number;
  setCropImage: (val: MyImage) => void;
};

const initialError = {
  images: false,
  coverImage: false,
  cropImage: false,

  sync: false,

  event: false,
  user: false,
  socket: false,
};

export const useCreateEventImages = (logs?: boolean) => {
  const log = (msg: string, space: boolean = true) => {
    if (!logs) return;
    console.log(`${msg}`);
    if (space) console.log(``);
  };

  const { event, resetEventChange } = useEvent();
  const [setInit, runInit] = useTimeout();

  const addServerImage = useServerImage(`add`, `event`, logs);
  const editServerImage = useServerImage(`edit`, `event`, logs);
  const removeServerImage = useServerImage(`remove`, `event`, logs);
  const serverCoverImage = useServerImage(`cover`, `event`, logs);

  const [images, setImages] = useOnChange<MyImage[]>([]);
  const [coverImage, setCoverImage] = useOnChange<string | undefined>(
    undefined
  );
  const [render, setRender] = useState<number[]>([1]);
  const [index, setIndex] = useState(-1);

  const [loading, setLoading] = useState(-1);
  const [success, setSuccess] = useState(false);

  const [error, setError] = useState(initialError);

  const maxImages = 8;

  useInit(() => {
    resetEventChange();
  });

  useEffect(() => {
    let stop = true;

    for (let key in error) {
      if (error[key as keyof typeof error]) stop = false;
    }

    if (stop) {
      return;
    }
  }, [error]);

  useEffect(() => {
    setInit(init, 250);
    runInit();
  }, [stringify(event?.images), event?.coverImage, success]);

  const init = () => {
    log(`Init Called`, false);
    if (!event) {
      log(`No Event`);
      return;
    }

    if (isSyncedWithEvent()) {
      log(`State is same as Event`);
      return;
    }

    let eImages = event.images;
    let eCoverImage = event.coverImage;
    let coverIndex = event.images.findIndex(
      (val) => val.imageId === eCoverImage
    );

    if (eImages.length > maxImages) {
      log(`Event has too many images - should never happen`);
      return;
    }

    let newRender = [];

    for (let _ of eImages) {
      newRender.push(1);
    }

    if (newRender.length < maxImages) newRender.push(1);

    if (newRender.length !== render.length) {
      log(`Updating Render`, false);
      setRender(newRender);
    }

    if (eCoverImage !== coverImage) {
      log(`Updating Cover Image`, false);
      setCoverImage(eCoverImage);
    }

    if (success) {
      log(`Resetting load`, false);
      setLoading(-1);
    }

    if (index === -1 && coverIndex !== -1) {
      log(`Updating Initial Index`, false);
      setIndex(coverIndex);
    }

    setImages(eImages);
    log(`Updating Images`, false);
  };

  const isSyncedWithEvent = () => {
    log(`Check ui state and event state to see if changes`, false);
    if (!event) {
      log(`No event`, false);
      return false;
    }

    let eImages = event.images;

    if (event.coverImage !== coverImage) {
      log(`Cover Image change`, false);
      return false;
    }

    if (eImages.length !== images.length) {
      log(`Image length change`, false);
      return false;
    }

    const getDraftImage = (imageId: string) =>
      eImages.find((val) => val.imageId === imageId);

    for (let image of images) {
      let draftImage = getDraftImage(image.imageId);

      if (!draftImage) {
        log(`Draft does not have image that UI has`, false);
        return false;
      }

      if (stringify(draftImage) != stringify(image)) {
        log(`Draft Image and UI Image are not exactly equal`, false);
        return false;
      }
    }

    log(`Draft is synchronized with UI state`, false);
    return true;
  };

  const addImage = (index: number, image: MyImage) => {
    let maxIndex = images.length - 1;

    let added = false;

    setLoading(index);
    setSuccess(false);

    const success = (edit: boolean) => () => {
      log(`${added ? "Add" : "Edit"} Image Success`);
      setLoading(-1);
      setSuccess(true);
      resetEventChange();
    };
    const fail = (edit: boolean) => (err?: string) => {
      log(`${added ? "Add" : "Edit"} Image Fail`);
      setLoading(-1);
      setSuccess(false);
      resetEventChange();
    };

    if (index <= maxIndex) {
      log(`Edit Image Called`, false);
      editServerImage({ image }, success(true), fail(true));
    } else {
      log(`Add Image Called`, false);
      added = true;
      addServerImage({ image }, success(false), fail(false));
    }
  };

  const removeImage = (index: number) => {
    log(`Remove Image Called: ${index}`, false);
    let maxIndex = images.length - 1;

    if (index > maxIndex) {
      log(`Index is to high - should not happen`);
      return;
    }

    setLoading(index);

    const success = () => {
      log(`Remove Image success`);
      setLoading(-1);
      setSuccess(true);
      resetEventChange();
    };
    const fail = (err?: string) => {
      log(`Remove Image fail`);
      setLoading(-1);
      setSuccess(false);
      resetEventChange();
    };

    log(`Remove Server Image called`, false);
    removeServerImage({ image: images[index] }, success, fail);

    if (index === getCoverImageIndex() && index >= 0) {
      log(`Remove Update Cover image`);
      changeCover(index - 1);
    }
  };

  const getCoverImageIndex = () => {
    return images.findIndex((val) => val.imageId === coverImage);
  };

  const changeCover = (index: number) => {
    log(`Change Cover Image called`, false);
    let maxIndex = images.length - 1;
    if (index > maxIndex) {
      log(`Index out of bounds - should not happen`);
      return;
    }
    let newCover = "";

    if (index >= 0) newCover = images[index].imageId;

    if (coverImage === newCover) {
      log(`Should Unset Cover Image`, false);
      newCover = "";
    }

    setLoading(index);
    setSuccess(false);

    const success = () => {
      log(`Change Cover Image success`);
      setLoading(-1);
      setSuccess(true);
      resetEventChange();
    };
    const fail = () => {
      log(`Change Cover Image fail`);
      setLoading(-1);
      setSuccess(false);
      resetEventChange();
    };

    log(`Change Server Image Called`, false);
    serverCoverImage({ cover: newCover }, success, fail);
  };

  const clearErr = () => {
    setError(initialError);
  };

  return {
    images,
    addImage,
    removeImage,
    render,
    coverImage,
    setCoverImage: changeCover,
    index,
    setIndex,
    loading,
    success,
  };
};
