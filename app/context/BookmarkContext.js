import React, { createContext, useContext, useState } from "react";

const BookmarkContext = createContext();

export const BookmarkProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useState([]);

  const addBookmark = (movie) => {
    if (!bookmarks.find((m) => m.id === movie.id)) {
      setBookmarks([...bookmarks, movie]);
    }
  };

  const removeBookmark = (id) => {
    setBookmarks(bookmarks.filter((m) => m.id !== id));
  };

  const isBookmarked = (id) => bookmarks.some((m) => m.id === id);

  return (
    <BookmarkContext.Provider
      value={{ bookmarks, addBookmark, removeBookmark, isBookmarked }}
    >
      {children}
    </BookmarkContext.Provider>
  );
};

export const useBookmarks = () => useContext(BookmarkContext);
