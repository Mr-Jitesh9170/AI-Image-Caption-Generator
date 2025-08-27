import { HStack, Heading, FileUpload, Icon, Box, Button, Clipboard, Stack, Code } from "@chakra-ui/react"
import { useState } from "react"
import { LuUpload } from "react-icons/lu"


const CaptionGenerator = () => {
    const [imageData, setImageData] = useState(
        {
            fileData: ""
        }
    )
    const [imgCaption, setImgCaption] = useState("Copy your caption...")
    const [isLoading, setLoading] = useState(false)
    const uploadImageHandler = async (e) => {
        e.preventDefault();
        setLoading(true)
        const formData = new FormData();
        formData.append("file", imageData.fileData);
        try {
            let response = await fetch("http://127.0.0.1:5000/generate-caption/", {
                method: "POST",
                body: formData
            });
            response = await response.json();
            setImgCaption(response.caption);
        } catch (error) {
            console.error("Image uploading error -> ", error);
        } finally {
            setLoading(false)
        }
    };



    const fileChange = (fileData) => {
        setImageData({
            fileData: fileData.acceptedFiles[0]
        });
    }
    return (
        <HStack flexDirection={"column"} padding={"5"} gap={"10"}>
            <Heading fontWeight={"bold"} width={"full"} borderRadius={"2xl"} border={"1px solid grey"} textAlign={"center"} padding={"5"}>Ai-Image Caption Generator</Heading>
            <Stack width={"full"} flexDirection={"row"} justifyContent={"space-between"} alignItems={"center"} border={"1px solid blue"} p={"5"} rounded={"xl"} >
                <Code animation="collapse-width 1s"  animationIterationCount={"infinite"} textStyle={"md"} variant="subtle">{isLoading ? "loading..." : imgCaption}</Code>
                <Clipboard.Root value={imgCaption}>
                    <Clipboard.Trigger asChild>
                        <Button variant="surface" size="xs">
                            <Clipboard.Indicator />
                            <Clipboard.CopyText />
                        </Button>
                    </Clipboard.Trigger>
                </Clipboard.Root>
            </Stack>
            <FileUpload.Root maxW="xl" alignItems="stretch" maxFiles={1} onFileChange={fileChange}>
                <FileUpload.HiddenInput />
                <FileUpload.Dropzone>
                    <Icon size="md" color="fg.muted">
                        <LuUpload />
                    </Icon>
                    <FileUpload.DropzoneContent>
                        <Box>Drag and drop Image here</Box>
                        <Box color="fg.muted">.png, .jpg up to 5MB</Box>
                    </FileUpload.DropzoneContent>
                </FileUpload.Dropzone>
                <FileUpload.List />
            </FileUpload.Root>
            <Button loading={isLoading} fontWeight={"bold"} width={"full"} loadingText="Uploading..." p={"5"} onClick={uploadImageHandler}>
                Image Upload
            </Button>
        </HStack>
    )
}

export default CaptionGenerator