!macro customInstall
  CreateShortCut "$SMPROGRAMS\Uninstall HushFlow.lnk" "$INSTDIR\Uninstall HushFlow.exe" "" "$INSTDIR\Uninstall HushFlow.exe" 0
!macroend

!macro customUnInstall
  Delete "$SMPROGRAMS\Uninstall HushFlow.lnk"
  ${ifNot} ${isUpdated}
    MessageBox MB_YESNO|MB_ICONQUESTION "Also delete your HushFlow history, dictionary and settings?$\r$\n$\r$\nChoose No to keep them in case you reinstall." /SD IDNO IDNO keepData
      RMDir /r "$PROFILE\.hushflow"
    keepData:
  ${endIf}
!macroend
