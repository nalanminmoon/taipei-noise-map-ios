import SwiftUI

@main
struct TaipeiNoiseMapApp: App {
    var body: some Scene {
        WindowGroup {
            WebView(url: URL(string: "noisemap://app/index.html")!)
                .ignoresSafeArea(.container, edges: .bottom)
        }
    }
}
