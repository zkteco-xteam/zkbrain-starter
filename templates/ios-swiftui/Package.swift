// swift-tools-version:5.7
import PackageDescription

let package = Package(
    name: "ZKBrainIosStarter",
    platforms: [
        .iOS(.v15)
    ],
    products: [
        .executable(name: "BrainMonitorApp", targets: ["BrainMonitorApp"])
    ],
    dependencies: [
        // Local offline XCFramework + official public NordicDFU SPM package
        .package(url: "https://github.com/NordicSemiconductor/IOS-DFU-Library.git", from: "4.16.0")
    ],
    targets: [
        .binaryTarget(
            name: "zkbrain_parser",
            path: "./Frameworks/zkbrain_parser.xcframework"
        ),
        .binaryTarget(
            name: "zkrecord",
            path: "./Frameworks/zkrecord.xcframework"
        ),
        .executableTarget(
            name: "BrainMonitorApp",
            dependencies: [
                "zkbrain_parser",
                "zkrecord",
                .product(name: "NordicDFU", package: "IOS-DFU-Library")
            ],
            path: "Sources",
            linkerSettings: [
                .linkedLibrary("c++")
            ]
        )
    ]
)
