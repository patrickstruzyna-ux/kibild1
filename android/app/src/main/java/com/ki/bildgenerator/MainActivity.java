package com.ki.bildgenerator;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(android.os.Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Register plugins
        registerPlugin(com.getcapacitor.community.speechrecognition.SpeechRecognition.class);
    }
}
