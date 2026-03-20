import { useMemo, useRef, useState, useEffect } from "react"
import animeData, { getAnimeTitle } from "../anime-data"
import { domToBlob } from "modern-screenshot"
import { toast } from "sonner"
import { usePersistState } from "./hooks"
import { useI18n } from "./i18n-context"
import { LanguageToggle } from "./LanguageToggle"


export const App = () => {
  const { t, language } = useI18n()
  const [selectedAnime, setSelectedAnime] = usePersistState<string[]>(
    "selectedAnime",
    []
  )

  const wrapper = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = t("title")
  }, [language, t])

  const imageToBlob = async () => {
    if (!wrapper.current) return

    const blob = await domToBlob(wrapper.current, {
      scale: 2,
      filter(el) {
        if (el instanceof HTMLElement && el.classList.contains("remove")) {
          return false
        }
        return true
      },
    })

    return blob
  }

  const copyImage = async () => {
    const blob = await imageToBlob()

    if (!blob) return

    await navigator.clipboard.write([
      new ClipboardItem({
        [blob.type]: blob,
      }),
    ])
  }

  const downloadImage = async () => {
    if (!wrapper.current) return

    const blob = await imageToBlob()

    if (!blob) return

    const url = URL.createObjectURL(blob)

    const a = document.createElement("a")
    a.href = url
    a.download = "anime-sedai.png"
    a.click()

    URL.revokeObjectURL(url)
  }

  const [showOnlySelected, setShowOnlySelected] = useState<boolean>(false)

  const totalAnime = Object.values(animeData).flatMap((year) => {
    return year.map((item) => getAnimeTitle(item, "zh"))
  }).length

  return (
    <>
      <div className="flex flex-col gap-4 pb-10">
        <div className="p-4 flex flex-col md:items-center">
          <div className="flex justify-end mb-4">
            <LanguageToggle />
          </div>
          <div className="w-full overflow-x-auto">
            <div
              className="flex flex-col bg-white w-fit mx-auto rounded-lg shadow-lg overflow-hidden border border-gray-100"
              ref={wrapper}
            >
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 justify-between p-3 text-lg font-bold flex text-white">
                <h1>
                  {t("title")}
                  <span className="remove"> - {t("subtitle")}</span>
                  <span className="ml-2 text-indigo-100 font-medium">
                    {t("website")}
                  </span>
                </h1>
                <span className="shrink-0 whitespace-nowrap bg-white/20 px-3 py-1 rounded-full text-sm">
                  {t("watchedCount", {
                    count: selectedAnime.length,
                    total: totalAnime,
                  })}
                </span>
              </div>
              {Object.keys(animeData).map((year) => {
                const items = animeData[year] || []
                const hasSelectedItems = items.some(item => {
                  const animeKey = getAnimeTitle(item, "zh")
                  return selectedAnime.includes(animeKey)
                })
                if (showOnlySelected && !hasSelectedItems) {
                  return null
                }
                return (
                  <div key={year} className="flex border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <div
                      className={`
                      bg-indigo-500 shrink-0 text-white flex items-center font-bold justify-center p-1
                      h-16 md:h-20 
                      ${language === "en" ? "w-16 md:w-20" : "w-16 md:w-20"}
                      border-r border-indigo-600
                    `}
                    >
                      <span
                        className={`${
                          language === "en"
                            ? "text-sm md:text-base"
                            : "text-base"
                        } text-center font-medium`}
                      >
                        {year}
                      </span>
                    </div>
                    <div className="flex shrink-0">
                      {items.filter(item => {
                        const animeKey = getAnimeTitle(item, "zh")
                        return !showOnlySelected || selectedAnime.includes(animeKey)
                      }).map((item) => {
                        const animeKey = getAnimeTitle(item, "zh")
                        const displayTitle = getAnimeTitle(item, language)
                        const isSelected = selectedAnime.includes(animeKey)
                        return (
                          <button
                            key={animeKey}
                            className={`
                              h-16 md:h-20 
                              ${
                                language === "en"
                                  ? "w-32 md:w-44"
                                  : "w-26 md:w-32"
                              }
                              border-l border-gray-100 break-words text-center shrink-0 inline-flex items-center 
                              p-2 overflow-hidden justify-center cursor-pointer 
                              ${language === "en" ? "text-xs" : "text-sm"} 
                              ${
                                isSelected
                                  ? "bg-emerald-500 text-white"
                                  : "hover:bg-gray-100 text-gray-800"
                              }
                              transition-all duration-300 ease-in-out
                              hover:shadow-md
                            `}
                            title={displayTitle}
                            onClick={() => {
                              setSelectedAnime((prev) => {
                                if (isSelected) {
                                  return prev.filter(
                                    (title) => title !== animeKey
                                  )
                                }
                                return [...prev, animeKey]
                              })
                            }}
                          >
                            <span
                              className={`leading-tight w-full ${
                                language === "en"
                                  ? "line-clamp-4"
                                  : "line-clamp-3"
                              } font-medium`}
                            >
                              {displayTitle}
                            </span>
                          </button>
                        )
                      })}
                      <div className="w-0 h-16 md:h-20 border-r border-gray-100" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex gap-3 justify-center flex-wrap items-center">
          <button
            type="button"
            className="border rounded-md px-4 py-2 inline-flex"
            onClick={() => {
              setSelectedAnime(
                Object.values(animeData).flatMap((year) => {
                  return year
                    .map((item) => getAnimeTitle(item, "zh"))
                })
              )
            }}
          >
            {t("selectAll")}
          </button>

          {selectedAnime.length > 0 && (
            <button
              type="button"
              className="border rounded-md px-4 py-2 inline-flex"
              onClick={() => {
                setSelectedAnime([])
              }}
            >
              {t("clear")}
            </button>
          )}

          <button
            type="button"
            className="border rounded-md px-4 py-2 inline-flex"
            onClick={() => {
              toast.promise(copyImage(), {
                success: t("copySuccess"),
                loading: t("copying"),
                error(error) {
                  return t("copyFailed", {
                    error:
                      error instanceof Error
                        ? error.message
                        : t("unknownError"),
                  })
                },
              })
            }}
          >
            {t("copyImage")}
          </button>

          <button
            type="button"
            className="border rounded-md px-4 py-2 inline-flex"
            onClick={() => {
              toast.promise(downloadImage(), {
                success: t("downloadSuccess"),
                loading: t("downloading"),
                error(error) {
                  return t("downloadFailed", {
                    error:
                      error instanceof Error
                        ? error.message
                        : t("unknownError"),
                  })
                },
              })
            }}
          >
            {t("downloadImage")}
          </button>

          <div className="flex items-center gap-2 ml-2">
            <span>{t("showOnlySelected")}</span>
            <button
              type="button"
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${showOnlySelected ? 'bg-emerald-500' : 'bg-gray-200'}`}
              onClick={() => setShowOnlySelected(!showOnlySelected)}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${showOnlySelected ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        <div className="mt-20 text-center">
          {t("footer")}
        </div>

        <div className="text-center text-xs text-gray-400 mt-2">
          {t("secondaryDev")} 
          <a
            href="http://wpa.qq.com/msgrd?v=3&uin=1193921227&site=qq&menu=yes"
            target="_blank"
            className="underline mx-1"
          >
            {t("authorName")}
          </a>
          {t("secondaryDevSuffix")}
          <a
            href="https://github.com/egoist/anime-sedai"
            target="_blank"
            className="underline mx-1"
          >
            egoist/anime-sedai
          </a>
        </div>
      </div>
    </>
  )
}
