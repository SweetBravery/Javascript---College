<xsl:stylesheet version = "1.0" encoding="utf-8" xmlns:xsl = "http://www.w3.org/1999/XSL/Transform">

    <xsl:template match = "/galleta">
        <html>
            <body>
                <h1>Galleta</h1>
                <table border = "1">
                    <thead>
                        <tr>
                            <th>Campo</th>
                            <th>Dato</th>
                        </tr>
                    </thead>
                    <tbody>
                        <xsl:for-each select="nutricional/*">
                            <tr>
                                <td>
                                    <xsl:value-of select="name()"/>
                                </td>
                                <td>
                                    <xsl:value-of select="."/>
                                    <xsl:value-of select="@unidades"/>
                                </td>
                            </tr>
                        </xsl:for-each>
                    </tbody>
                </table>
            </body>
        </html>
    </xsl:template>

</xsl:stylesheet>
