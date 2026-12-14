import UIKit
import WebKit
import Capacitor
import GoogleSignIn

final class RafiqController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        guard let client = Bundle.main.object(forInfoDictionaryKey: "GIDClientID") as? String,
              client.hasSuffix(".apps.googleusercontent.com"),
              let types = Bundle.main.object(forInfoDictionaryKey: "CFBundleURLTypes") as? [[String: Any]],
              let schemes = types.first?["CFBundleURLSchemes"] as? [String],
              schemes.contains(client.split(separator: ".").reversed().joined(separator: ".")) else { return }
        bridge?.registerPluginInstance(RafiqGoogle())
    }
}

@objc(RafiqGoogle)
public class RafiqGoogle: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "RafiqGoogle"
    public let jsName = "RafiqGoogle"
    public let pluginMethods = [CAPPluginMethod(name: "login", returnType: CAPPluginReturnPromise)]
    @objc func login(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let vc = self.bridge?.viewController else { call.reject("credential"); return }
            GIDSignIn.sharedInstance.signIn(withPresenting: vc) { result, error in
                guard let token = result?.user.idToken?.tokenString else {
                    call.reject((error as NSError?)?.code == -5 ? "cancel" : "credential")
                    return
                }
                GIDSignIn.sharedInstance.signOut()
                call.resolve(["token": token])
            }
        }
    }
}

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = RafiqController()
        window?.makeKeyAndVisible()

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    private var task: UIBackgroundTaskIdentifier = .invalid
    private func finishSync() {
        if task != .invalid {
            UIApplication.shared.endBackgroundTask(task)
            task = .invalid
        }
    }
    func sceneDidEnterBackground(_ scene: UIScene) {
        guard let vc = window?.rootViewController as? CAPBridgeViewController,
              let web = vc.webView, task == .invalid else { return }
        task = UIApplication.shared.beginBackgroundTask(withName: "Save Rafiq progress") { [weak self] in
            self?.finishSync()
        }
        web.callAsyncJavaScript("return await window.rafiqFlush?.()", arguments: [:], in: nil, in: .page) {
            [weak self] _ in self?.finishSync()
        }
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        if URLContexts.contains(where: { GIDSignIn.sharedInstance.handle($0.url) }) { return }
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}
