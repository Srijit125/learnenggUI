import { View, ActivityIndicator } from "react-native";
import { WebView} from "react-native-webview";
import { useEffect, useState } from "react";

type Props= {
    route: {
        params: {
            courseId: string;
            chapterId: string;
        }
    }
}

export default function NotesViewerScreen({route}: Props){
    const {courseId, chapterId} = route.params
    const [html, setHtml] = useState<string|null>(null)
    useEffect(()=>{
        // getNotesHtml(courseId, chapterId).then(setHtml)
        console.log("Get Notes HTML")
    },[])

    if (!html) {
        return <ActivityIndicator size={"large"}/>
    }

    return(
        <WebView
        originWhitelist={["*"]}
        source={{html}}
        javaScriptEnabled
        domStorageEnabled
        allowsFullscreenVideo
        />
    )
}