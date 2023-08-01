import {useEffect, useState} from 'react';
import {MyImage} from '../interfaces';
import {useEvent} from '../../providers';
import {stringify} from '../utils';
import {useOnChange} from './useOnChange';
import {useInit} from './useInit';
import {useTimeout} from './useTimeout';
import {useServerImage} from './useServerImage';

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

  const {event, resetEventChange} = useEvent();
  const [setInit, runInit] = useTimeout();

  const addServerImage = useServerImage(`add`, `event`, logs);
  const editServerImage = useServerImage(`edit`, `event`, logs);
  const removeServerImage = useServerImage(`remove`, `event`, logs);
  const serverCoverImage = useServerImage(`cover`, `event`, logs);

  const [images, setImages] = useOnChange<MyImage[]>([]);
  const [coverImage, setCoverImage] = useOnChange<string | undefined>(
    undefined,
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
    if (!event) {
      return;
    }

    if (isSyncedWithEvent()) {
      return;
    }

    let eImages = event.images;
    let eCoverImage = event.coverImage;
    let coverIndex = event.images.findIndex(val => val.imageId === eCoverImage);

    if (eImages.length > maxImages) {
      return;
    }

    let newRender = [];

    for (let _ of eImages) {
      newRender.push(1);
    }

    if (newRender.length < maxImages) newRender.push(1);

    if (newRender.length !== render.length) {
      setRender(newRender);
    }

    if (eCoverImage !== coverImage) {
      setCoverImage(eCoverImage);
    }

    if (success) {
      setLoading(-1);
    }

    if (index === -1 && coverIndex !== -1) {
      setIndex(coverIndex);
    }

    setImages(eImages);
  };

  const isSyncedWithEvent = () => {
    if (!event) {
      return false;
    }

    let eImages = event.images;

    if (event.coverImage !== coverImage) {
      return false;
    }

    if (eImages.length !== images.length) {
      return false;
    }

    const getDraftImage = (imageId: string) =>
      eImages.find(val => val.imageId === imageId);

    for (let image of images) {
      let draftImage = getDraftImage(image.imageId);

      if (!draftImage) {
        return false;
      }

      if (stringify(draftImage) != stringify(image)) {
        return false;
      }
    }

    return true;
  };

  const addImage = (index: number, image: MyImage) => {
    let maxIndex = images.length - 1;

    let added = false;

    setLoading(index);
    setSuccess(false);

    const success = (edit: boolean) => () => {
      setLoading(-1);
      setSuccess(true);
      resetEventChange();
    };
    const fail = (edit: boolean) => (err?: string) => {
      setLoading(-1);
      setSuccess(false);
      resetEventChange();
    };

    if (index <= maxIndex) {
      editServerImage({image}, success(true), fail(true));
    } else {
      added = true;
      addServerImage({image}, success(false), fail(false));
    }
  };

  const removeImage = (index: number) => {
    let maxIndex = images.length - 1;

    if (index > maxIndex) {
      return;
    }

    setLoading(index);

    const success = () => {
      setLoading(-1);
      setSuccess(true);
      resetEventChange();
    };
    const fail = (err?: string) => {
      setLoading(-1);
      setSuccess(false);
      resetEventChange();
    };

    removeServerImage({image: images[index]}, success, fail);

    if (index === getCoverImageIndex() && index >= 0) {
      changeCover(index - 1);
    }
  };

  const getCoverImageIndex = () => {
    return images.findIndex(val => val.imageId === coverImage);
  };

  const changeCover = (index: number) => {
    let maxIndex = images.length - 1;
    if (index > maxIndex) {
      return;
    }
    let newCover = '';

    if (index >= 0) newCover = images[index].imageId;

    if (coverImage === newCover) {
      newCover = '';
    }

    setLoading(index);
    setSuccess(false);

    const success = () => {
      setLoading(-1);
      setSuccess(true);
      resetEventChange();
    };
    const fail = () => {
      setLoading(-1);
      setSuccess(false);
      resetEventChange();
    };

    serverCoverImage({cover: newCover}, success, fail);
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
