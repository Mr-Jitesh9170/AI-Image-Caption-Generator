import { HStack, Heading, FileUpload, Icon, Box, Button, Clipboard, Stack, Text } from "@chakra-ui/react"
import { useState } from "react"
import { LuUpload } from "react-icons/lu"


const CaptionGenerator = () => {
    const [imageData, setImageData] = useState(
        {
            fileData: ""
        }
    )
    
    const fileChange = () => { setImageData() }
    return (
        <HStack flexDirection={"column"} padding={"10"} gap={"10"}>
            <Heading fontWeight={"bold"} borderRadius={"2xl"} border={"1px solid grey"} textAlign={"center"} padding={"5"}>Image Caption Generator</Heading>
            <Stack flexDirection={"row"} justifyContent={"space-between"} alignItems={"center"} border={"1px solid blue"} p={"5"} rounded={"xl"} >
                <Text textStyle="md">This is the text component</Text>
                <Clipboard.Root value="https://chakra-ui.com">
                    <Clipboard.Trigger asChild>
                        <Button variant="surface" size="xs">
                            <Clipboard.Indicator />
                            <Clipboard.CopyText />
                        </Button>
                    </Clipboard.Trigger>
                </Clipboard.Root>
            </Stack>
            <FileUpload.Root maxW="xl" alignItems="stretch" maxFiles={10} onFileChange={fileChange}>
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
            <Button loading={false} fontWeight={"bold"} loadingText="Uploading..." p={"5"}>
                Image Upload
            </Button>
        </HStack>
    )
}

export default CaptionGenerator